@echo off
setlocal
cd /d "%~dp0"
title NOVA TASKS - Local Development

echo ==============================================
echo              NOVA TASKS WORKSPACE
echo ==============================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed or is not on PATH.
  echo Install Node.js 22 LTS from https://nodejs.org/en/download/
  echo Then close and reopen this window and run this file again.
  echo.
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo npm was not found. Reinstall Node.js and keep the default npm option enabled.
  pause
  exit /b 1
)
if not exist "node_modules" (
  echo First run: downloading the required project libraries...
  echo Please keep this window open and make sure the internet is connected.
  call npm install
  if errorlevel 1 (
    echo.
    echo Dependency installation failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)
echo.
echo Starting NOVA TASKS. Your browser should open automatically.
echo Keep this window open while using the application.
echo Press Ctrl+C to stop the local server.
echo.
call npm run dev -- --open
pause
