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

if ([string]::IsNullOrWhiteSpace($ProjectId)) {
  throw "Firebase project id is required. Run: `$env:FIREBASE_PROJECT_ID='your-project-id'; npm run deploy:firebase"
}

Assert-Command "npm"
Assert-Command "npx"

Run-Step "TypeScript check" {
  npm run lint
}

Run-Step "Production build" {
  npm run build
}

$indexPath = Join-Path (Get-Location) "dist\index.html"
if (-not (Test-Path -LiteralPath $indexPath)) {
  throw "Build output is invalid: dist/index.html was not found."
}

Run-Step "Firebase hosting deploy" {
  if ($Preview -or -not [string]::IsNullOrWhiteSpace($ChannelId)) {
    if ([string]::IsNullOrWhiteSpace($ChannelId)) {
      $ChannelId = "preview"
    }

    npx firebase-tools hosting:channel:deploy $ChannelId --project $ProjectId --expires 7d
  }
  else {
    npx firebase-tools deploy --only hosting --project $ProjectId
  }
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
