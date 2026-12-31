@echo off
setlocal
cd /d "%~dp0"
set "APP_URL=http://localhost:5173/"

echo Checking for an existing portfolio server...
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -Uri '%APP_URL%' -UseBasicParsing -TimeoutSec 2; if ($r.StatusCode -eq 200) { exit 0 } else { exit 1 } } catch { exit 1 }"
if not errorlevel 1 (
  echo Portfolio is already running. Opening %APP_URL%
  start "" "%APP_URL%"
  exit /b 0
)

if not exist "node_modules\.bin\vite.cmd" (
  echo Installing project dependencies...
  call npm install
  if errorlevel 1 exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -Command "$lockDir = Join-Path (Get-Location) 'node_modules/.vite/lock'; if (Test-Path $lockDir) { Get-ChildItem -LiteralPath $lockDir -Filter '*.json' -File | ForEach-Object { try { $lock = Get-Content -LiteralPath $_.FullName -Raw | ConvertFrom-Json; $owner = Get-Process -Id ([int]$lock.pid) -ErrorAction SilentlyContinue; if (-not $owner -and $lock.root -eq (Get-Location).Path.Replace('\','/')) { Remove-Item -LiteralPath $_.FullName -Force } } catch { } } }"

echo Starting the portfolio at http://127.0.0.1:5173/
call npm run dev -- --host 127.0.0.1 --open
