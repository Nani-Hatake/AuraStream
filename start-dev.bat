@echo off
title StreamPulse Dev Server
cd /d "%~dp0Frontend"
echo.
echo  StreamPulse - starting dev server...
echo  App will open at: http://localhost:3000/index.html
echo  Keep this window open. Close it to stop the server.
echo.
start "" "http://localhost:3000/index.html"
npm run dev
pause
