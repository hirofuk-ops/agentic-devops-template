Data directory

- `migrations/`: SQL マイグレーションスクリプトを格納します。順番番号で実行します。
- `seeds/`: 初期データの SQL/CSV を置きます。

ローカルでの実行例（SQL Server 接続）:

PowerShell:

```powershell
# 環境変数をセット
$env:DB_CONN = "Server=localhost;Database=mydb;User Id=sa;Password=Your_password123;TrustServerCertificate=True;"

# マイグレーション実行
.\run_migrations.ps1 -ConnectionString $env:DB_CONN

# シード実行
.\run_seeds.ps1 -ConnectionString $env:DB_CONN
```

CI では `sqlcmd` もしくは Azure CLI を使って Azure SQL に適用してください。

テスト実行例:

PowerShell:

```powershell
# シード適用 + 基本チェック
.\test_run_seeds.ps1 -ConnectionString $env:DB_CONN
```