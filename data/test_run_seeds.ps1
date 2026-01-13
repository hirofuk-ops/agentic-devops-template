param(
  [Parameter(Mandatory=$true)]
  [string]$ConnectionString
)

# Run seeds then perform basic counts to validate
$seedDir = Join-Path $PSScriptRoot "seeds"
$seeds = Get-ChildItem -Path $seedDir -Filter "*.sql" | Sort-Object Name

foreach ($s in $seeds) {
  Write-Host "Applying seed $($s.Name)..."
  & sqlcmd -S "$ConnectionString" -i $s.FullName
  if ($LASTEXITCODE -ne 0) {
    Write-Error "Failed to apply $($s.Name)"
    exit $LASTEXITCODE
  }
}

# Simple counts
Write-Host "Checking counts..."
$counts = @(
  @{name='Products'; sql="SELECT COUNT(*) FROM Products"},
  @{name='ProductTags'; sql="SELECT COUNT(*) FROM ProductTags"},
  @{name='Orders'; sql="SELECT COUNT(*) FROM Orders"}
)

# Add additional counts for new seed tables
$counts += @(
  @{name='OrderItems'; sql="SELECT COUNT(*) FROM OrderItems"},
  @{name='CartItems'; sql="SELECT COUNT(*) FROM CartItems"}
)

foreach ($c in $counts) {
  $out = & sqlcmd -S "$ConnectionString" -Q $c.sql -h -1
  if ($LASTEXITCODE -ne 0) {
    Write-Error "Failed to query $($c.name)"
    exit $LASTEXITCODE
  }
  Write-Host "$($c.name): $out"
}

Write-Host "Seed test finished."
