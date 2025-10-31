# Start Backend Server
Write-Host "Starting Backend Server..." -ForegroundColor Green
cd backend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; npm start"
Write-Host "✓ Backend terminal opened" -ForegroundColor Green

Start-Sleep -Seconds 2

# Start Frontend Server
Write-Host "Starting Frontend Server..." -ForegroundColor Green
cd ..\frontend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; npm start"
Write-Host "✓ Frontend terminal opened" -ForegroundColor Green

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Servers Starting! 🚀" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Backend: http://localhost:3000" -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:4200" -ForegroundColor Yellow
Write-Host ""
Write-Host "Wait for both servers to start, then open:" -ForegroundColor White
Write-Host "http://localhost:4200" -ForegroundColor Cyan
Write-Host ""
