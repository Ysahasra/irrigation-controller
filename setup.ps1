# Quick Start Script for Smart Irrigation Controller

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Smart Irrigation Controller - Quick Start" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Setup Backend
Write-Host "Step 1: Setting up Backend..." -ForegroundColor Yellow
cd backend

if (-not (Test-Path ".env")) {
    Write-Host "Creating .env file..." -ForegroundColor Green
    Copy-Item .env.example .env
    Write-Host "✓ .env file created. Please edit it with your settings!" -ForegroundColor Green
    Write-Host "  - Add MongoDB URI (local or Atlas)" -ForegroundColor White
    Write-Host "  - Add Weather API key from openweathermap.org" -ForegroundColor White
} else {
    Write-Host "✓ .env file already exists" -ForegroundColor Green
}

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Backend dependencies installed!" -ForegroundColor Green
    } else {
        Write-Host "✗ Backend installation failed" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "✓ Backend dependencies already installed" -ForegroundColor Green
}

cd ..

# Step 2: Setup Frontend
Write-Host ""
Write-Host "Step 2: Setting up Frontend..." -ForegroundColor Yellow
cd frontend

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Frontend dependencies installed!" -ForegroundColor Green
    } else {
        Write-Host "✗ Frontend installation failed" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "✓ Frontend dependencies already installed" -ForegroundColor Green
}

cd ..

# Done
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Setup Complete! 🎉" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Edit backend/.env file with your MongoDB URI and Weather API key" -ForegroundColor White
Write-Host "2. Open TWO terminals:" -ForegroundColor White
Write-Host "   Terminal 1: cd backend && npm start" -ForegroundColor Cyan
Write-Host "   Terminal 2: cd frontend && npm start" -ForegroundColor Cyan
Write-Host "3. Open browser: http://localhost:4200" -ForegroundColor White
Write-Host ""
Write-Host "For MongoDB:" -ForegroundColor Yellow
Write-Host "  - Local: mongodb://localhost:27017/irrigation" -ForegroundColor White
Write-Host "  - Atlas: Get free cluster at mongodb.com/cloud/atlas" -ForegroundColor White
Write-Host ""
Write-Host "For Weather API:" -ForegroundColor Yellow
Write-Host "  - Get free key at: https://openweathermap.org/api" -ForegroundColor White
Write-Host ""
