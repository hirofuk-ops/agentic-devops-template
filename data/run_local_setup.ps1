param(
  [Parameter(Mandatory=$false)]
  [string]$Server = "localhost,1438",
  [Parameter(Mandatory=$false)]
  [string]$Database = "mydb",
  [Parameter(Mandatory=$false)]
  [string]$User = "sa",
  [Parameter(Mandatory=$false)]
  [string]$Password = "P@ssw0rd",
  [Parameter(Mandatory=$false)]
  [switch]$RunTests
)

# Build connection string
$ConnectionString = "Server=$Server;Database=$Database;User Id=$User;Password=$Password;TrustServerCertificate=True;"
Write-Host "Using connection string: $ConnectionString"

# Run migrations
Write-Host "Running migrations..."
& pwsh -NoProfile -File (Join-Path $PSScriptRoot "run_migrations.ps1") -ConnectionString $ConnectionString
if ($LASTEXITCODE -ne 0) { Write-Error "Migrations failed"; exit $LASTEXITCODE }

# Run seeds
Write-Host "Running seeds..."
& pwsh -NoProfile -File (Join-Path $PSScriptRoot "run_seeds.ps1") -ConnectionString $ConnectionString -RunTests:$RunTests
if ($LASTEXITCODE -ne 0) { Write-Error "Seeds failed"; exit $LASTEXITCODE }

Write-Host "Local DB setup completed."

# Print next steps
Write-Host "Next: start back (mock or func) and front as documented in docs/ops/local_deployment.md"
