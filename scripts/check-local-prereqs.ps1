param(
  [switch]$FailOnMissing
)

function Check-Command($name) {
  $cmd = Get-Command $name -ErrorAction SilentlyContinue
  if ($null -eq $cmd) {
    Write-Host "MISSING: $name" -ForegroundColor Red
    return $false
  }
  Write-Host "FOUND: $name -> $($cmd.Path)" -ForegroundColor Green
  return $true
}

$allOk = $true
$allOk = (Check-Command 'sqlcmd') -and $allOk
$allOk = (Check-Command 'func') -and $allOk
$allOk = (Check-Command 'swa') -and $allOk
$allOk = (Check-Command 'pnpm') -and $allOk

# Check env vars
if (-not $env:DB_CONN) { Write-Host 'ENV MISSING: DB_CONN' -ForegroundColor Yellow; $allOk = $false }
else { Write-Host 'ENV OK: DB_CONN set' -ForegroundColor Green }

if (-not $env:AZURE_STORAGE_CONNECTION_STRING) { Write-Host 'ENV MISSING: AZURE_STORAGE_CONNECTION_STRING' -ForegroundColor Yellow; $allOk = $false }
else { Write-Host 'ENV OK: AZURE_STORAGE_CONNECTION_STRING set' -ForegroundColor Green }

if ($FailOnMissing -and -not $allOk) { Write-Host 'One or more prerequisites missing' -ForegroundColor Red; exit 2 }

if ($allOk) { Write-Host 'All prerequisites appear available' -ForegroundColor Green }
else { Write-Host 'Some prerequisites are missing or not set' -ForegroundColor Yellow }
