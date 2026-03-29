@echo off
echo.
echo 🚀 Evoltep - Quick Start Setup
echo ==============================
echo.

REM Check for Node.js
where node >nul 2>nul
if errorlevel 1 (
    echo ✗ Node.js not found
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

REM Check for Python
where python >nul 2>nul
if errorlevel 1 (
    echo ✗ Python 3 not found
    echo Download from: https://python.org/
    pause
    exit /b 1
)

echo ✓ Node.js found: 
node --version
echo ✓ Python found: 
python --version
echo.

REM Setup Frontend
echo 🎨 Setting up Frontend...
cd frontend

if exist ".env.local" (
    echo   .env.local already exists
) else (
    copy .env.example .env.local
    echo   ✓ Created .env.local
)

echo   Installing dependencies...
call npm install

if errorlevel 1 (
    echo   ✗ Frontend setup failed
    cd ..
    pause
    exit /b 1
)

echo   ✓ Frontend ready
cd ..
echo.

REM Setup Backend
echo 🧠 Setting up Backend...
cd backend

if exist ".env.local" (
    echo   .env.local already exists
) else (
    copy .env.example .env.local
    echo   ✓ Created .env.local
)

REM Create virtual environment
if not exist "venv" (
    echo   Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate.bat

echo   Installing dependencies...
pip install -r requirements.txt

if errorlevel 1 (
    echo   ✗ Backend setup failed
    cd ..
    pause
    exit /b 1
)

echo   ✓ Backend ready
cd ..
echo.

REM Summary
echo ==============================
echo ✓ Setup Complete!
echo ==============================
echo.
echo 📌 Next Steps:
echo.
echo 1️⃣  Start Backend (in one terminal):
echo    cd backend
echo    venv\Scripts\activate.bat
echo    python app.py
echo.
echo 2️⃣  Start Frontend (in another terminal):
echo    cd frontend
echo    npm run dev
echo.
echo 3️⃣  Open in Browser:
echo    Frontend: http://localhost:5173
echo    Backend:  http://127.0.0.1:5000
echo    Admin:    http://localhost:5173/admin
echo.
echo Happy coding! 🎉
echo.
pause
