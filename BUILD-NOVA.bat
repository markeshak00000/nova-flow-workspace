@echo off
setlocal
cd /d "%~dp0"
title NOVA TASKS - Production Build

where node >nul 2>nul
if errorlevel 1 (
  echo Install Node.js 22 LTS first: https://nodejs.org/en/download/
  pause
  exit /b 1
)
if not exist "node_modules" (
  echo Installing project libraries...
  call npm install
  if errorlevel 1 (
    echo Dependency installation failed. Check your internet connection.
    pause
    exit /b 1
  )
)
echo Building the optimized production website...
call npm run build
if errorlevel 1 (
  echo Build failed. Review the error shown above.
  pause
  exit /b 1
)
echo.
echo Build completed. The website files are in the dist folder.
pause
