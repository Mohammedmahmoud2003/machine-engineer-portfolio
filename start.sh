#!/bin/bash

# Machine Engineer Profile Management System - Quick Start Script
# This script starts both the backend and frontend servers

echo ""
echo "========================================"
echo "Machine Engineer Profile Management"
echo "========================================"
echo ""

# Check if backend node_modules exists
if [ ! -d "backend/node_modules" ]; then
    echo "Installing backend dependencies..."
    cd backend
    npm install
    cd ..
fi

# Check if frontend node_modules exists
if [ ! -d "frontend/node_modules" ]; then
    echo "Installing frontend dependencies..."
    cd frontend
    npm install
    cd ..
fi

echo ""
echo "Starting Backend Server (Port 5000)..."
echo "Starting Frontend Server (Port 3000)..."
echo ""
echo "Please wait while servers are starting..."
echo ""

# Start backend in background
cd backend
npm start &
BACKEND_PID=$!
cd ..

# Wait a moment for backend to start
sleep 3

# Start frontend in background
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "========================================"
echo "Servers started successfully!"
echo "========================================"
echo ""
echo "Backend:  http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop the servers"
echo ""

# Wait for both processes
wait
