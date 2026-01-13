param(
  [Parameter(Mandatory=$true)]
  [string]$ConnectionString,
  [Parameter(Mandatory=$false)]
  [switch]$RunTests
)

# Define explicit execution order to satisfy FK dependencies
$ordered = @(
  "products_seed.sql",
  "products_more_seed.sql",
  "product_tags_seed.sql",
  "product_tags_more_seed.sql",
  "orders_seed.sql",
  "order_items_seed.sql",
  "cart_items_seed.sql"
)

foreach ($name in $ordered) {
  $path = Join-Path $PSScriptRoot "seeds\$name"
  if (Test-Path $path) {
    Write-Host "Applying seed $name..."
    & sqlcmd -S "$ConnectionString" -i $path
    if ($LASTEXITCODE -ne 0) {
      Write-Error "Failed to apply $name"
      exit $LASTEXITCODE
    }
  } else {
    Write-Host "Skipping missing seed: $name"
  }
}

Write-Host "Seeds applied."

if ($RunTests) {
  Write-Host "Running post-seed tests..."
  & pwsh -NoProfile -File (Join-Path $PSScriptRoot "test_run_seeds.ps1") -ConnectionString $ConnectionString
  if ($LASTEXITCODE -ne 0) {
    Write-Error "Post-seed tests failed"
    exit $LASTEXITCODE
  }
}
