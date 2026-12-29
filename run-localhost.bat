@echo off
title AI Student Assistant - Localhost Server
echo Starting AI Student Assistant on http://localhost:8000 ...
start "" "http://localhost:8000"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" -Port 8000
pause
