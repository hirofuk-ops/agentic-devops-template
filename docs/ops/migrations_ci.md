マイグレーションと CI 組み込み手順

目的

このドキュメントは SQL マイグレーションを CI パイプラインで安全に実行するための手順とガイドラインを示します。

前提条件

- マイグレーションは `/data/migrations` に格納される。
- ダウン（rollback）スクリプトは `*_down.sql` の命名規則で同フォルダに置く。
- CI 実行ランナーは `sqlcmd` もしくは Azure CLI を利用できること。

ワークフロー（推奨）

1. PR マージ前 (開発ブランチ):
   - ローカルで `run_migrations.ps1` を実行して差分を検証。
   - テスト環境（ステージング）にマイグレーションを適用し、E2E を実行。

2. 本番デプロイパイプライン:
   - マイグレーションはデプロイジョブの一部として実行。
   - 事前にデータベースのスナップショット/バックアップを取得。
   - マイグレーション適用後、ヘルスチェックを実行してサービスの整合性を確認。

注意: UNIQUE 制約追加前の重複対策

- `ProductTags` のように UNIQUE 制約を追加するマイグレーションを適用する場合、事前に重複がないことを確認する必要があります。
- 推奨手順:
  1. `data/maintenance/check_duplicate_producttags.sql` を実行し、重複がないか確認する。
  2. 重複が見つかった場合は、まず `data/maintenance/export_duplicate_producttags.ps1` を実行して重複サンプルを CSV 出力しレビューする。
  3. レビュー後に `data/migrations/003_clean_duplicate_producttags.sql` を先に適用してクリーンアップする。
  3. クリーンアップ後に `data/migrations/003_add_producttags_unique.sql` を適用する。


CI 実装例（GitHub Actions）

```yaml
name: Deploy to Azure SQL

on:
  workflow_dispatch:
  push:
    branches:
      - main

jobs:
  migrate:
    runs-on: ubuntu-latest
+    steps:
+      - uses: actions/checkout@v4
+      - name: Set up sqlcmd
+        run: |
+          sudo apt-get update && sudo apt-get install -y mssql-tools unixodbc-dev
+      - name: Run migrations
+        env:
+          DB_CONN: ${{ secrets.AZURE_SQL_CONN }}
+        run: |
+          echo "Running migrations"
+          # Example: run each migration using sqlcmd
+          for f in data/migrations/*.sql; do
+            echo "Applying $f"
+            /opt/mssql-tools/bin/sqlcmd -S "$DB_CONN" -i $f
+          done
```

ロールバック方針

- 自動ロールバックはデータ損失リスクが高いため慎重に導入。緊急時は `run_migrations_rollback.ps1` を利用して手動でロールバックを実行。
- 本番でのロールバックはまずスナップショットを作成し、手順をドキュメント化した上で実行すること。

安全対策

- マイグレーションは小さく分ける。破壊的変更はメンテナンスウィンドウで実行。
- 事前にテスト/ステージング環境で必ず検証。
- マイグレーションの前にバックアップとスナップショットを必須化。
