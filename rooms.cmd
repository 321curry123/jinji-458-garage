@echo off
setlocal
cd /d "%~dp0"
set "NODE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if not exist "%NODE%" set "NODE=node.exe"
if not exist node_modules\ws\package.json (
  echo Run npm ci --omit=dev --ignore-scripts once before starting the room service.
  exit /b 1
)
"%NODE%" "room\server.mjs" %*
exit /b %errorlevel%
