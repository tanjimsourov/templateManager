$ErrorActionPreference = "Stop"

$Root = Resolve-Path (Join-Path $PSScriptRoot "..")
$Dist = Join-Path $Root "dist"
$Zip = Join-Path $Dist "husmerk-template-implementation-commands.zip"

New-Item -ItemType Directory -Force -Path $Dist | Out-Null
if (Test-Path $Zip) {
  Remove-Item -LiteralPath $Zip -Force
}

$Files = @(
  (Join-Path $Root "commands\husmerk-template-implementation.commands.ps1"),
  (Join-Path $Root "commands\husmerk-template-implementation.commands.sh"),
  (Join-Path $Root "README.md"),
  (Join-Path $Root "LICENSE-NOTICE.md")
)

Compress-Archive -LiteralPath $Files -DestinationPath $Zip -Force
Write-Host "Command bundle created: $Zip"
