#!/usr/bin/env pwsh
# GitHub Setup Script for Windows PowerShell

Write-Host "🚀 Smart Irrigation Controller - GitHub Setup" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Green
Write-Host ""

# Check if git is installed
$gitInstalled = Get-Command git -ErrorAction SilentlyContinue
if (-not $gitInstalled) {
    Write-Host "❌ Git is not installed!" -ForegroundColor Red
    Write-Host "Please download and install Git from: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Git is installed" -ForegroundColor Green

# Check if .git exists
if (Test-Path .git) {
    Write-Host "⚠️  Git repository already initialized" -ForegroundColor Yellow
    $response = Read-Host "Do you want to reinitialize? (y/n)"
    if ($response -eq "y") {
        Remove-Item -Recurse -Force .git
        Write-Host "Removed existing .git directory" -ForegroundColor Yellow
    }
}

# Initialize git repository
if (-not (Test-Path .git)) {
    Write-Host "📦 Initializing Git repository..." -ForegroundColor Cyan
    git init
    Write-Host "✅ Git repository initialized" -ForegroundColor Green
}

# Configure git user (if not set)
$gitUserName = git config user.name
$gitUserEmail = git config user.email

if (-not $gitUserName) {
    $userName = Read-Host "Enter your Git username"
    git config user.name $userName
    Write-Host "✅ Git username set: $userName" -ForegroundColor Green
}

if (-not $gitUserEmail) {
    $userEmail = Read-Host "Enter your Git email"
    git config user.email $userEmail
    Write-Host "✅ Git email set: $userEmail" -ForegroundColor Green
}

# Add all files
Write-Host "📝 Adding files to Git..." -ForegroundColor Cyan
git add .

# Initial commit
Write-Host "💾 Creating initial commit..." -ForegroundColor Cyan
git commit -m "Initial commit: Smart Irrigation Controller MEAN Stack Application"

# Check for main/master branch
$currentBranch = git rev-parse --abbrev-ref HEAD
if ($currentBranch -ne "main") {
    Write-Host "🔄 Renaming branch to 'main'..." -ForegroundColor Cyan
    git branch -M main
}

Write-Host ""
Write-Host "✅ Repository is ready for GitHub!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Yellow
Write-Host "1. Go to https://github.com/new" -ForegroundColor White
Write-Host "2. Create a new repository named: smart-irrigation-controller" -ForegroundColor White
Write-Host "3. DO NOT initialize with README, .gitignore, or license" -ForegroundColor White
Write-Host "4. Copy the repository URL" -ForegroundColor White
Write-Host ""
Write-Host "5. Then run these commands:" -ForegroundColor White
Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/smart-irrigation-controller.git" -ForegroundColor Cyan
Write-Host "   git push -u origin main" -ForegroundColor Cyan
Write-Host ""
Write-Host "🎉 Your project will be on GitHub!" -ForegroundColor Green
