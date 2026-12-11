@echo off
setlocal
title FinVera Launcher
cd /d "%~dp0"
where node.exe >nul 2>nul
if errorlevel 1 (
  echo FinVera needs Node.js 20.9 or newer installed on this PC.
  echo Install Node.js, then double-click this file again.
  pause
  exit /b 1
)
node.exe "%~dp0scripts\launch.cjs" %*
if errorlevel 1 (
  echo.
  echo FinVera could not start. See the message above.
  pause
  exit /b 1
)
