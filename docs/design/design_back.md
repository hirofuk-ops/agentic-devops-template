# バックエンド設計書

作成日: 2026-01-13

目的: API のエンドポイント、認証/認可、画像アップロードと SAS 発行のフロー、決済モックの仕様を定義する。

主要 API (概要):

```text
GET  /api/products              -> 一覧 (query: status, tags, page, pageSize)
GET  /api/products/{id}         -> 詳細
POST /api/products              -> 作成 (admin)
PUT  /api/products/{id}         -> 更新 (admin)
DELETE /api/products/{id}      -> 削除 (admin)

POST /api/images/upload         -> 画像アップロード (multipart) -> returns blob path or SAS URL
GET  /api/images/sas            -> returns SAS URL for stored image (admin or product access)

POST /api/checkout              -> モック決済 / 実決済切替ポイント
GET  /api/orders/{id}           -> 注文詳細
```

認証/認可:
- EntraID をフロントで利用し、Access Token を Functions へ渡す。
- Functions はトークンの署名を検証しロール (admin) を確認する。
- 管理 API は `admin` ロールのみ許可する。

画像アップロード & SAS フロー（Mermaid シーケンス）:

```mermaid
sequenceDiagram
  participant U as User
  participant F as Frontend
  participant A as API
  participant B as Blob

  U->>F: 画像をアップロード
  F->>A: POST /api/images/upload (multipart)
  A->>B: upload blob (using Managed Identity)
  B-->>A: blob path
  A-->>F: 201 { path }
  F->>A: GET /api/images/sas?path=...
  A-->>F: { sasUrl }
  F->>U: 画像表示 (ブラウザが sasUrl から取得)
```

決済 API (モック) 要件:
- 開発中は決済はモックで常に成功するエンドポイントを提供する（`/api/checkout`）。
- 本番切替はインターフェース（provider adapter）を利用して外部決済に差し替え可能な構成にする。

エラー制御:
- API は一貫したエラー形式 (HTTP status + { code, message, details? }) を返す。
- 主要なエラーシナリオを定義し、クライアントへ適切なリカバリUIを提示する。

実装計画（概要）:
- Functions handlers の単体テストカバレッジ > 80%
- OpenAPI (Swagger) 定義を作成し、契約テストを整備する。
