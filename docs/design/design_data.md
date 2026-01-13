## 変更履歴（要約）

- 2026-01-13: 初期データ設計（Products, Orders, OrderItems, CartItems）を作成
- 2026-01-13: `ProductTags` によるタグ正規化を採用
- 2026-01-13: マイグレーション、ダウンスクリプト、シード雛形を追加
- 2026-01-14: インデックス、重複クリーンアップ、UNIQUE 制約、CI ワークフロー、シード検証を追加

## 概要

このドキュメントは Azure SQL 上で運用するためのスキーマ、マイグレーション、シード、および CI 実行手順をまとめます。実装は `data/migrations`、`data/seeds`、`data/maintenance` に置かれています。

主要エンティティ:

- `Products`
- `ProductTags` (normalized tags)
- `Orders`
- `OrderItems`
- `CartItems` (session-based)

## ER 図（Mermaid）

```mermaid
erDiagram
    PRODUCT {
      NVARCHAR id PK
      NVARCHAR name
      NVARCHAR description
      NVARCHAR image_path
      NVARCHAR status
      DECIMAL price
      NVARCHAR details
      DATETIME2 created_at
      DATETIME2 updated_at
    }
    PRODUCT_TAGS {
      NVARCHAR id PK
      NVARCHAR product_id FK
      NVARCHAR tag
    }
    ORDER {
      NVARCHAR id PK
      DECIMAL total
      DATETIME2 date
      NVARCHAR card_last_four
      NVARCHAR user_id
    }
    ORDER_ITEM {
      NVARCHAR id PK
      NVARCHAR order_id FK
      NVARCHAR product_id FK
      INT quantity
      DECIMAL unit_price
    }
    CART_ITEM {
      NVARCHAR id PK
      NVARCHAR product_id FK
      INT quantity
      NVARCHAR session_id
      DATETIME2 created_at
    }

    PRODUCT ||--o{ PRODUCT_TAGS : has
    PRODUCT ||--o{ ORDER_ITEM : referenced_by
    ORDER ||--o{ ORDER_ITEM : contains
    PRODUCT ||--o{ CART_ITEM : has
```

## テーブル定義（Azure SQL 推奨型）

- `Products`
  - `id` NVARCHAR(50) PRIMARY KEY
  - `name` NVARCHAR(200) NOT NULL
  - `description` NVARCHAR(MAX) NULL
  - `image_path` NVARCHAR(500) NULL -- Blob URL
  - `status` NVARCHAR(50) NOT NULL
  - `price` DECIMAL(12,2) NOT NULL
  - `details` NVARCHAR(MAX) NULL
  - `created_at` DATETIME2 DEFAULT SYSUTCDATETIME()
  - `updated_at` DATETIME2 NULL

- `ProductTags`
  - `id` NVARCHAR(50) PRIMARY KEY
  - `product_id` NVARCHAR(50) NOT NULL REFERENCES Products(id)
  - `tag` NVARCHAR(100) NOT NULL
  - UNIQUE(`product_id`, `tag`) -- enforced via `003_add_producttags_unique.sql`

- `Orders`
  - `id` NVARCHAR(50) PRIMARY KEY
  - `total` DECIMAL(12,2) NOT NULL
  - `date` DATETIME2 NOT NULL
  - `card_last_four` NVARCHAR(4) NULL
  - `user_id` NVARCHAR(50) NULL

- `OrderItems`
  - `id` NVARCHAR(50) PRIMARY KEY
  - `order_id` NVARCHAR(50) NOT NULL REFERENCES Orders(id)
  - `product_id` NVARCHAR(50) NOT NULL REFERENCES Products(id)
  - `quantity` INT NOT NULL
  - `unit_price` DECIMAL(12,2) NOT NULL

- `CartItems`
  - `id` NVARCHAR(50) PRIMARY KEY
  - `product_id` NVARCHAR(50) NOT NULL REFERENCES Products(id)
  - `quantity` INT NOT NULL
  - `session_id` NVARCHAR(200) NOT NULL
  - `created_at` DATETIME2 DEFAULT SYSUTCDATETIME()

## インデックス（実装済み）

- `IX_Products_Name` on `Products(name)` — 検索支援
- `IX_Products_Status` on `Products(status)` — ステータス絞り込み
- `IX_Products_Price` on `Products(price)` — 価格レンジ
- `IX_ProductTags_Tag` on `ProductTags(tag)` — タグ経由検索
- `IX_ProductTags_ProductId` on `ProductTags(product_id)` — 製品起点のタグ参照
- `IX_Orders_Date` on `Orders(date)` — 日付範囲検索
- `IX_OrderItems_OrderId` on `OrderItems(order_id)` — 注文アイテム取得

## マイグレーション（ファイル一覧）

- `data/migrations/001_create_products_orders.sql` — 初期テーブル作成（Products, Orders, OrderItems, CartItems, ProductTags）
- `data/migrations/002_add_indexes.sql` — インデックス追加
- `data/migrations/003_clean_duplicate_producttags.sql` — 重複削除（UNIQUE 適用前のクリーンアップ）
- `data/migrations/003_add_producttags_unique.sql` — `UNIQUE(product_id, tag)` 追加
- `data/migrations/001_create_products_orders_down.sql` — ダウンスクリプト（テーブル DROP）
- `data/migrations/003_add_producttags_unique_down.sql` — UNIQUE 削除（ダウン）

## シードファイル（実行順）

1. `data/seeds/products_seed.sql`
2. `data/seeds/products_more_seed.sql`
3. `data/seeds/product_tags_seed.sql`
4. `data/seeds/product_tags_more_seed.sql`
5. `data/seeds/orders_seed.sql`
6. `data/seeds/order_items_seed.sql`
7. `data/seeds/cart_items_seed.sql`

シード実行は `data/run_seeds.ps1 -ConnectionString <conn>` を利用（`-RunTests` オプションで `data/test_run_seeds.ps1` を自動実行）

## 運用 / CI 手順（要点）

- ローカル実行:

```powershell
$env:DB_CONN = "Server=localhost;Database=mydb;User Id=sa;Password=Your_password123;TrustServerCertificate=True;"
.\data\run_migrations.ps1 -ConnectionString $env:DB_CONN
.\data\run_seeds.ps1 -ConnectionString $env:DB_CONN -RunTests
```

- CI 実行（GitHub Actions 例）:
  - ワークフロー: `.github/workflows/migrate-and-seed.yml`（ステージングブランチに push で実行）
  - 事前に `AZURE_SQL_CONN` シークレットをセット
  - 重複チェック: `data/maintenance/check_duplicate_producttags.sql` を実行。重複がある場合はジョブ失敗・CSV をアーティファクト化して手動レビューを促す
  - マイグレーション → シード（`-RunTests`）

## 重複対策とロールバック

- 重複検出: `data/maintenance/check_duplicate_producttags.sql`
- 重複エクスポート: `data/maintenance/export_duplicate_producttags.ps1`（CSV を出力）
- 重複クリーン: `data/migrations/003_clean_duplicate_producttags.sql`
- ロールバック: `data/migrations/001_create_products_orders_down.sql`、`data/migrations/003_add_producttags_unique_down.sql`

## 運用メモ

- マイグレーションを CI で実行する前に必ずバックアップ/スナップショットを取得すること。
- 破壊的変更（DROP/列削除）はメンテナンスウィンドウで実行すること。
- `sqlcmd` と `mssql-tools` が実行環境に必要。

---

これでデータ設計ドキュメントの更新を完了しました。
