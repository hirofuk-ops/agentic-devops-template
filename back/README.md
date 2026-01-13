Back-end (Azure Functions) - README

目的:
- Azure Functions を使った API 実装の骨子を提供します。

ファイル構成:
- `functions/` - 各 HTTP トリガー関数のフォルダ
- `host.json` - Functions ホスト設定
- `local.settings.json` - 開発用設定（`local.settings.json.sample` をコピーして利用）
- `package.json`, `tsconfig.json` - Node/TypeScript 開発設定
- `deployment.md` - デプロイ手順

ローカル実行:
1. `cd back`
2. Node と npm をインストール
3. `npm install`
4. `func start`（Azure Functions Core Tools が必要）

注意:
- 本フォルダは骨子です。実装は `docs/design/design_back.md` と `docs/impl/impl_tasks_back.md` に従って進めてください。
