param(
  [Parameter(Mandatory=$true)]
  [string]$ConnectionString,
  [Parameter(Mandatory=$false)]
  [string]$OutCsv = "duplicate_producttags.csv"
)

# Export duplicates to CSV for review before cleanup
$query = @"
SELECT product_id, tag, COUNT(*) AS cnt
FROM ProductTags
GROUP BY product_id, tag
HAVING COUNT(*) > 1
"@

$tempFile = Join-Path $PSScriptRoot $OutCsv

# Run query and capture output using sqlcmd -W -s"," -h -1
$cmd = "sqlcmd -S \"$ConnectionString\" -Q \"$query\" -W -s"," -h -1"
Write-Host "Executing: $cmd"

$process = Start-Process -FilePath pwsh -ArgumentList "-NoProfile -Command \"$cmd | Out-File -FilePath \"$tempFile\" -Encoding UTF8\"" -NoNewWindow -Wait -PassThru

if ($process.ExitCode -ne 0) {
  Write-Error "Failed to export duplicates"
  exit $process.ExitCode
}

Write-Host "Duplicate export written to: $tempFile"
