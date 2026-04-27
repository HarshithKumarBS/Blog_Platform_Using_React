@echo off
echo Starting Blog Platform...

start cmd /k "cd /d H:\1\blog-platform\backend && npm run dev"
timeout /t 3 > nul
start cmd /k "cd /d H:\1\blog-platform\frontend && npm run dev"

timeout /t 5 > nul
start http://localhost:5173

echo App opened in browser