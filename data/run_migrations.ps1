param(
  [Parameter(Mandatory=$true)]
  [string]$ConnectionString
)

# Simple migration runner using sqlcmd (assumes sqlcmd in PATH)
$scriptDir = Join-Path $PSScriptRoot "migrations"
$migrations = Get-ChildItem -Path $scriptDir -Filter "*.sql" | Sort-Object Name

foreach ($m in $migrations) {
  Write-Host "Applying $($m.Name)..."
  & sqlcmd -S "$ConnectionString" -i $m.FullName
  if ($LASTEXITCODE -ne 0) {
    Write-Error "Failed to apply $($m.Name)"
    exit $LASTEXITCODE
  }
}

Write-Host "Migrations applied."
