param(
  [Parameter(Mandatory=$true)]
  [string]$ConnectionString
)

# Simple rollback runner using sqlcmd (assumes sqlcmd in PATH)
$scriptDir = Join-Path $PSScriptRoot "migrations"
$downs = Get-ChildItem -Path $scriptDir -Filter "*_down.sql" | Sort-Object Name -Descending

foreach ($d in $downs) {
  Write-Host "Applying down script $($d.Name)..."
  & sqlcmd -S "$ConnectionString" -i $d.FullName
  if ($LASTEXITCODE -ne 0) {
    Write-Error "Failed to apply $($d.Name)"
    exit $LASTEXITCODE
  }
}

Write-Host "Rollbacks applied."
