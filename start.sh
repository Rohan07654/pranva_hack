#!/bin/bash
# MindEase Dashboard - Quick Start Script

echo "🎉 Welcome to MindEase - AI Stress Management Dashboard"
echo "=================================================="
echo ""
echo "This script will help you get started in seconds!"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "📥 Please download from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js detected: $(node --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
    echo ""
    echo "🚀 Starting development server..."
    echo ""
    echo "Your app will open at: http://localhost:3000"
    echo ""
    npm run dev
else
    echo "❌ Installation failed!"
    exit 1
fi
