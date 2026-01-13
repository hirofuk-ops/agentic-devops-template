# フロントエンド設計書

作成日: 2026-01-13

目的: 既存のフロント成果物 (`/front`) を基に、コンポーネント構成、状態管理、API 連携パターン、認証フロー、画像表示戦略を定義する。

コンポーネント構成（主要）:
- `Navigation` - ナビゲーションとカートバッジ
- `ProductCatalog` - フィルタ付き商品グリッド
- `ProductCard` - 商品カード（画像、ステータス、価格）
- `ProductDetail` - 商品詳細ビュー
- `CartView` / `CheckoutView` - カートとチェックアウト
- `AdminPanel` - 管理 CRUD

状態管理:
- ローカル: `useKV` (localStorage) を一時的に利用
- 長期: API ベースのデータ同期（`react-query` を採用済み）を推奨。キャッシュ戦略と stale-while-revalidate を用いる。

API 連携方針:
- フロントは `/api/*` を呼び出す。モック階層を用意して開発時に外部依存を切り離す。
- 画像は Blob の SAS URL を使って直接ブラウザで取得する。

認証フロー:
- Static Web Apps の EntraID を用いてログインを実施。
- フロントは ID トークンを取得し、Functions へ API 呼び出し時に付与する。

画像表示とプレースホルダ:
- 画像ロード失敗時はプレースホルダ SVG または製品名の表示を行う。
- 画像のプリフェッチとレスポンシブ画像 (srcset) を検討する。

アクセシビリティ:
- キーボード操作、スクリーンリーダーへの配慮、カラーコントラスト基準の順守を設計段階で記載する。

デプロイと環境:
- 環境変数: API_BASE, AUTH_CLIENT_ID 等を Static Web Apps の環境設定で管理する。
- 環境ごとにキーを切り替え、ローカルでは `.env.local` を使う。

実装タスク（概要）:
- Front: `implement react-query adapters for /api`, `replace useKV with query/mutation flows`, `admin image upload flow with SAS`.
