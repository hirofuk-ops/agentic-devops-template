# agentic-devops-template

簡易ローカル起動ガイド — `docs/ops/local_deployment.md` と `README.local.md` の内容を統合したルート README です。

## ローカル実行（最短手順）

1. 前提
   - SQL エミュレータ（localhost:1438）を起動
   - Azurite を起動（http://127.0.0.1:10000）
   - `func` と `swa` がインストール済み

チェック（任意）: ルートにある `scripts/check-local-prereqs.ps1` を実行して必要なツールと環境変数が揃っているか確認できます。

```powershell
pwsh .\scripts\check-local-prereqs.ps1 -FailOnMissing
```

2. 環境変数（PowerShell 例）

```powershell
$env:DB_CONN = "Server=localhost,1438;Database=mydb;User Id=sa;Password=P@ssw0rd;TrustServerCertificate=True;"
$env:AZURE_STORAGE_CONNECTION_STRING = "DefaultEndpointsProtocol=http;AccountName=devstoreaccount1;AccountKey=Eby8vdM02xNOcqFlq...;BlobEndpoint=http://127.0.0.1:10000/devstoreaccount1;"
```

3. DB 準備

```powershell
cd data
.\run_local_setup.ps1
```

4. バックエンド（モック）起動

```powershell
cd back
npm ci
npm run dev:mock
```

5. フロント起動

```powershell
cd front
pnpm install
pnpm run dev
# open http://localhost:5173
```

## 詳細手順とトラブルシュート
詳しい手順は [docs/ops/local_deployment.md](docs/ops/local_deployment.md#L1) を参照してください。

## 開発ワークフロー
- フロント: pnpm-based, dev server は Vite
- バック: Azure Functions / mock server で開発可能

## 変更履歴
- 2026-01-14: ルート README 作成（ローカル実行統合）
