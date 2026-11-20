# ==============================================================================
# NEXUS AI - Dual Server Development Launcher (PowerShell)
# ==============================================================================

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host " NEXUS AI - Emergency Intelligence System Launcher" -ForegroundColor Yellow
Write-Host " Tagline: Every Second Matters. Every Signal Saves Lives." -ForegroundColor DarkGray
Write-Host "==========================================================" -ForegroundColor Cyan

# 1. Start Backend in separate job/window
Write-Host "`n[1/3] Starting FastAPI Backend on http://127.0.0.1:8000 ..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "python -m uvicorn backend.main:app --reload --port 8000"

# 2. Start Frontend in separate job/window
Write-Host "[2/3] Starting Vite Frontend on http://localhost:5173 ..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"

# 3. Wait briefly and open browser
Start-Sleep -Seconds 3
Write-Host "[3/3] Opening browser at http://localhost:5173 ..." -ForegroundColor Cyan
Start-Process "http://localhost:5173"

Write-Host "`nNEXUS AI is now running!" -ForegroundColor Green
Write-Host "- Frontend UI: http://localhost:5173" -ForegroundColor White
Write-Host "- Backend API: http://127.0.0.1:8000" -ForegroundColor White
Write-Host "- Swagger Docs: http://127.0.0.1:8000/docs" -ForegroundColor White
