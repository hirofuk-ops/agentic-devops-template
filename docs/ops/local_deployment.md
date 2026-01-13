# ローカル実行手順

このドキュメントは `.github/prompts/7_local_run_with_emulator.prompt.md` の指示に従い、ローカルでバックエンドとフロントエンドをエミュレータを使って実行する手順をまとめたものです。

前提
- OS: Windows
- SQL Database エミュレータが起動済み（localhost:1438）
- Azurite が起動済み（Blob: http://127.0.0.1:10000）
- Azure Functions Core Tools (`func`) がインストール済み
- Azure Static Web Apps CLI (`swa`) がインストール済み

目的
1. `back` を SQL DB と Storage エミュレータで動かす
2. `front` を SWA エミュレータで起動し `back` を利用する
3. この手順を文書化する

1) データベースの準備
- SQL Server エミュレータが `localhost:1438` で稼働していることを確認してください。
- 環境変数例（PowerShell）:

```powershell
$env:DB_CONN = "Server=localhost,1438;Database=mydb;User Id=sa;Password=P@ssw0rd;TrustServerCertificate=True;"
```

- マイグレーション実行（PowerShell）:

```powershell
cd data
.\run_migrations.ps1 -ConnectionString $env:DB_CONN
```

- シード実行（PowerShell）:

```powershell
cd data
.\run_seeds.ps1 -ConnectionString $env:DB_CONN
```

2) ストレージの準備（Azurite）
- Azurite が起動済みであることを確認してください（Blob: http://127.0.0.1:10000）。
- 環境変数例（PowerShell）:

```powershell
$env:AZURE_STORAGE_CONNECTION_STRING = "DefaultEndpointsProtocol=http;AccountName=devstoreaccount1;AccountKey=Eby8vdM02xNOcqFlq...;BlobEndpoint=http://127.0.0.1:10000/devstoreaccount1;"
```

3) バックエンドの起動（2通り）

A. Functions エミュレータ（実DB接続）

```powershell
cd back
copy local.settings.json.sample local.settings.json
# local.settings.json 内の DB_CONN を上記と一致させる
npm ci
npm run build
npm start
# もしくは: func start
```

B. モックサーバ（DB スタブ、フロント開発向け）

```powershell
cd back
npm ci
npm run dev
# mock server runs on http://localhost:4000
```

4) フロントエンドの起動（SWA エミュレータ）

```powershell
cd front
pnpm install
# back の mock server を使う場合: swa start --run "pnpm run dev" --api "../back"
# もしくは単純に:
pnpm run dev
# UI: http://localhost:5173

簡易起動コマンド（まとめて実行する例）:

```powershell
# 1) DB と Azurite が動作していることを確認
# 2) バックエンド（モック）
cd back
npm ci
npm run dev:mock

# 3) フロントを起動
cd ..\front
pnpm install
pnpm run dev
```
```

SWA の起動例（API 統合）:

```powershell
cd front
swa start http://localhost:5173 --api ../back
```

5) 確認手順
- ブラウザで前述の UI URL を開き、製品一覧や注文作成が動作するかを確認してください。
- API エンドポイント例:
  - GET http://localhost:4000/api/products
  - POST http://localhost:4000/api/orders

6) トラブルシューティング
- DB 接続エラー: `DB_CONN` 設定とエミュレータの起動状況を確認
- Azurite エラー: サービスの URL と `AZURE_STORAGE_CONNECTION_STRING` を確認
- Functions 起動失敗: `func --version` を確認し、必要な Node バージョンが合っているか確認

---

7) 追加情報: SWA / Functions / Azurite の詳細

SWA エミュレータ（注意点）:
- 開発サーバ (Vite) と統合する場合: `swa start --run "pnpm run dev" --api ../back` のように `--run` を使うと、SWA がフロントを起動して API プロキシを提供します。
- API プロキシはローカルの `/api` パスへリダイレクトします。フロント側で絶対 URL を使っているとプロキシが働かないため、相対パス（例: `/api/products`）を使うことを推奨します。
- ポート衝突の対処: 既に `5173`（Vite）や `4280`（SWA デフォルト）を使っている場合、SWA の起動オプションでポート指定やフロントのポート変更を検討してください。

Functions エミュレータ（ヒント）:
- ローカルで実際の Function を起動するには `func start`（または `npm run dev:func`）を利用します。起動時のログにバインド失敗や環境変数不足のメッセージが出ることがあるのでログを確認してください。
- `local.settings.json` は機密情報を含めないでください。サンプル `local.settings.json.sample` をコピーして値を合わせてください。
- よくあるエラー: "Error: Failed to connect to DB" → `DB_CONN` のホスト/ポート/認証を見直す。エミュレータ側が別プロセスで動作しているか確認。

Azurite 起動例:
- グローバルにインストールして起動する例:

```powershell
npx azurite --silent --location ./azurite --debug ./azurite/debug.log
```

- コンテナで起動する場合、または別プロセスで起動していることを確認してください。Blob のエンドポイントは `http://127.0.0.1:10000`、Queue は `10001`、Table は `10002` です。

8) よくあるトラブルと対処（具体例）
- エラー: "ECONNREFUSED" (DB コネクション)
  - 対処: `$env:DB_CONN` のホストとポートがエミュレータのリッスン先と一致しているか確認。SQL エミュレータは `localhost,1438` などカンマ区切りのポート指定が必要なケースがあります。

- エラー: "Could not find command 'swa'" / "func: command not found"
  - 対処: `pwsh .\scripts\check-local-prereqs.ps1` を実行してツールの存在を確認し、見つからない場合は `npm i -g @azure/static-web-apps-cli` や Azure Functions Core Tools をインストールしてください。

- エラー: CORS / API 呼び出しがフロントから失敗する
  - 対処: フロントを `swa start` 経由で起動しているか確認します。SWA を使わず Vite 単体で起動する場合は、`vite` 側で `proxy` 設定（`vite.config.ts`）を使って `/api` を mock server にプロキシする必要があります。

- エラー: Azurite に接続できない（ストレージ操作で 404/403）
  - 対処: `AZURE_STORAGE_CONNECTION_STRING` の `BlobEndpoint` が `http://127.0.0.1:10000/devstoreaccount1` のように正しく設定されているか確認します。Azurite を `npx azurite` で起動した場合は 10000 番ポートで待ち受けています。

補足: バージョン確認コマンド

```powershell
func --version
swa --version
npx azurite --version
sqlcmd -?
```

変更履歴
- 2026-01-14: 作成
