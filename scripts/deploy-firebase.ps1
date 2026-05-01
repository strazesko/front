param(
  [string]$ProjectId = $env:FIREBASE_PROJECT_ID,
  [string]$ChannelId = $env:FIREBASE_CHANNEL_ID,
  [string]$VerifyUrl = $env:FIREBASE_HOSTING_URL,
  [switch]$Preview
)

$ErrorActionPreference = "Stop"

function Assert-Command($Name) {
  if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
    throw "Command '$Name' was not found. Install it or make sure it is available in PATH."
  }
}

function Run-Step($Title, $ScriptBlock) {
  Write-Host ""
  Write-Host "==> $Title" -ForegroundColor Cyan
  & $ScriptBlock
}

# Project id is optional now: if .firebaserc is present, the Firebase CLI picks default from there.
$rcPath = Join-Path (Get-Location) ".firebaserc"
if ([string]::IsNullOrWhiteSpace($ProjectId) -and -not (Test-Path -LiteralPath $rcPath)) {
  throw "Firebase project id is required. Either create .firebaserc or run: `$env:FIREBASE_PROJECT_ID='your-project-id'; npm run deploy:firebase"
}

Assert-Command "npm"
Assert-Command "npx"

Run-Step "TypeScript check" {
  npm run lint
}

Run-Step "Production build" {
  npm run build
}

# Legacy asset copier: harmless no-op after migration to public/media.
# Kept for the transition window; remove once you delete scripts/copy-legacy-assets.mjs.
$copierPath = Join-Path (Get-Location) "scripts\copy-legacy-assets.mjs"
if (Test-Path -LiteralPath $copierPath) {
  Run-Step "Copy any remaining /institut/ refs (no-op after migration)" {
    node scripts/copy-legacy-assets.mjs
  }
}

$indexPath = Join-Path (Get-Location) "dist\index.html"
if (-not (Test-Path -LiteralPath $indexPath)) {
  throw "Build output is invalid: dist/index.html was not found."
}

$mediaPath = Join-Path (Get-Location) "dist\media"
if (-not (Test-Path -LiteralPath $mediaPath)) {
  Write-Host "WARNING: dist/media not found. Images may 404 on the deployed site." -ForegroundColor Yellow
  Write-Host "         Make sure public/media/ exists (run scripts/migrate-legacy-to-public.mjs once)." -ForegroundColor Yellow
}

Run-Step "Firebase hosting deploy" {
  $deployArgs = @()
  $useChannel = $Preview -or -not [string]::IsNullOrWhiteSpace($ChannelId)

  if ($useChannel) {
    if ([string]::IsNullOrWhiteSpace($ChannelId)) {
      $ChannelId = "preview"
    }
    $deployArgs = @("firebase-tools", "hosting:channel:deploy", $ChannelId, "--expires", "7d")
  }
  else {
    $deployArgs = @("firebase-tools", "deploy", "--only", "hosting")
  }

  if (-not [string]::IsNullOrWhiteSpace($ProjectId)) {
    $deployArgs += @("--project", $ProjectId)
  }

  npx @deployArgs
}

if (-not [string]::IsNullOrWhiteSpace($VerifyUrl)) {
  Run-Step "HTTP verification" {
    $response = Invoke-WebRequest -Uri $VerifyUrl -UseBasicParsing

    if ($response.StatusCode -ne 200) {
      throw "Verification failed: expected HTTP 200, got $($response.StatusCode)."
    }

    if ($response.Content -notmatch '<div id="root">') {
      throw "Verification failed: deployed page does not contain the React root element."
    }

    Write-Host "Verified $VerifyUrl" -ForegroundColor Green
  }
}

Write-Host ""
Write-Host "Firebase deploy finished." -ForegroundColor Green
