# テスト設計書

作成日: 2026-01-13

目的: 単体テスト・結合テスト・E2E・性能テストの戦略、ツール、主要テストケースを定義する。

テストピラミッド:
- 単体テスト (React components, utilities, Azure Functions handlers)
- 結合テスト (API contract + DB)
- E2E (ユーザフロー: カタログ->カート->チェックアウト)
- 性能テスト (負荷・スケーリング評価)

推奨ツール:
- 単体: Jest + React Testing Library
- E2E: Playwright
- API 契約: Pact / OpenAPI contract testing
- 負荷: k6

主要テストケース（抜粋）:
- TC-UI-01: カタログロード時に全製品が表示される
- TC-UI-02: フィルタ適用で結果が変わる
- TC-UI-03: カートに追加・数量変更・削除が機能する
- TC-API-01: GET /api/products returns 200 + schema
- TC-API-02: POST /api/checkout (mock) returns success and order created
- TC-PERF-01: カタログページで秒間 1000 ユーザ相当の負荷を k6 で検証

CI 実行フロー:
- PR 毎に単体 + lint を実行
- マージ前に API 契約テスト及び E2E スモークを実行
- 主要リリース時に性能テストを実行しレポートを生成

テストデータとシード:
- テスト用 DB の初期データはマイグレーションとシードスクリプトで管理する。
