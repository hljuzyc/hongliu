@echo off
chcp 65001 > nul
title 红柳工作室 · 历届成员导入工具
cd /d "%~dp0\.."

echo ============================================
echo   红柳工作室 · 历届成员 CSV → 网页导入
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [!] 检测不到 Node.js，请先安装 https://nodejs.org/
    pause
    exit /b 1
)

node tools\import_members.js
echo.
echo ============================================
pause
