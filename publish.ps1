# UI-GIZMO Publishing Script for Windows PowerShell

Write-Host "🚀 UI-GIZMO Publishing Script" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan

# Check if git is initialized
if (-not (Test-Path ".git")) {
    Write-Host "❌ Git repository not initialized. Please run:" -ForegroundColor Red
    Write-Host "   git init" -ForegroundColor Yellow
    Write-Host "   git remote add origin https://github.com/jahanzaib9599/ui-gizmo.git" -ForegroundColor Yellow
    exit 1
}

# Check if GitHub token is set
if (-not $env:GITHUB_TOKEN) {
    Write-Host "❌ GITHUB_TOKEN environment variable not set." -ForegroundColor Red
    Write-Host "Please set your GitHub token:" -ForegroundColor Yellow
    Write-Host "   `$env:GITHUB_TOKEN=`"your_github_token_here`"" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To create a GitHub token:" -ForegroundColor Cyan
    Write-Host "1. Go to GitHub Settings → Developer settings → Personal access tokens" -ForegroundColor White
    Write-Host "2. Click 'Generate new token (classic)'" -ForegroundColor White
    Write-Host "3. Select scopes: write:packages, read:packages, repo" -ForegroundColor White
    Write-Host "4. Copy the token and set it as GITHUB_TOKEN" -ForegroundColor White
    exit 1
}

Write-Host "✅ GitHub token found" -ForegroundColor Green

# Build the package
Write-Host "🔨 Building package..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Build successful!" -ForegroundColor Green

# Login to GitHub Packages
Write-Host "🔐 Logging in to GitHub Packages..." -ForegroundColor Yellow
npm login --registry=https://npm.pkg.github.com

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Login failed!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Login successful!" -ForegroundColor Green

# Publish the package
Write-Host "📦 Publishing package..." -ForegroundColor Yellow
npm publish

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Publishing failed!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Package published successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "🎉 UI-GIZMO is now available at:" -ForegroundColor Cyan
Write-Host "   @jahanzaib9599/ui-gizmo" -ForegroundColor White
Write-Host ""
Write-Host "Install with:" -ForegroundColor Cyan
Write-Host "   npm install @jahanzaib9599/ui-gizmo" -ForegroundColor White
Write-Host ""
Write-Host "Happy coding! 🎨✨" -ForegroundColor Magenta
