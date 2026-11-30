@echo off
setlocal
cd /d "%~dp0"
title Keyframe Studio

rem Use Node.js 18 or newer if this computer has it; otherwise a portable copy in .\runtime.
set "NODE="
where node >nul 2>nul
if not errorlevel 1 (
  node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 18 ? 0 : 1)" >nul 2>nul
  if not errorlevel 1 set "NODE=node"
)
if not defined NODE if exist "runtime\node\node.exe" set "NODE=runtime\node\node.exe"
if not defined NODE (
  echo Node.js 18 or newer was not found. A portable copy will be downloaded into this folder.
  echo Nothing is installed on the computer.
  echo.
  powershell -NoProfile -ExecutionPolicy Bypass -File "tools\get-node.ps1"
  if errorlevel 1 (
    echo.
    echo Could not prepare Node.js. Check the internet connection and run start.bat again.
    pause
    exit /b 1
  )
  set "NODE=runtime\node\node.exe"
)

"%NODE%" server.mjs --open %*
if errorlevel 1 pause
