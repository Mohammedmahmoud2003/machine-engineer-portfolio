@echo off
REM Machine Engineer Profile Management System - Quick Start Script
REM This script starts both the backend and frontend servers

echo.
echo ========================================
echo Machine Engineer Profile Management
echo ========================================
echo.

REM Check if backend node_modules exists
if not exist "backend\node_modules" (
    echo Installing backend dependencies...
    cd backend
    call npm install
    cd ..
)

REM Check if frontend node_modules exists
if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
)

echo.
echo Starting Backend Server (Port 5000)...
echo Starting Frontend Server (Port 3000)...
echo.
echo Please wait while servers are starting...
echo.

REM Start backend in a new window
start "Backend Server" cmd /k "cd backend && npm start"

REM Wait a moment for backend to start
timeout /t 3 /nobreak

REM Start frontend in a new window
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo Servers started successfully!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press Ctrl+C in each window to stop the servers
pause
