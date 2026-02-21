@echo off
REM MindEase Dashboard - Quick Start Script for Windows

echo.
echo 🎉 Welcome to MindEase - AI Stress Management Dashboard
echo ==================================================
echo.
echo This script will help you get started in seconds!
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed!
    echo 📥 Please download from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js detected: 
node --version
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

if errorlevel 1 (
    echo ❌ Installation failed!
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully!
echo.
echo 🚀 Starting development server...
echo.
echo Your app will open at: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.
timeout /t 3

call npm run dev
pause
