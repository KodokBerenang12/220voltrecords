@echo off
title TWO-TWENTY VOLT RECORDS - Official Label Server
cd /d "%~dp0"

where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Starting Two-Twenty Volt Records via Node.js...
    start "" "http://localhost:3000"
    node server.js
) else (
    echo Starting Two-Twenty Volt Records via Built-in Windows Server...
    powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" -Port 3000
)
pause
