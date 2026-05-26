@echo off
chcp 65001 > nul
title 红柳工作室 · 生成 Excel 填写表
cd /d "%~dp0\.."

echo ============================================
echo   生成 历届成员填写表.xls
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [!] 检测不到 Node.js，请先安装 https://nodejs.org/
    pause
    exit /b 1
)

node tools\generate_excel.js
echo.
echo ============================================
echo  文件位置：tools\历届成员填写表.xls
echo  发给大家填即可。填好后保存为 CSV 再用"导入成员.bat"
echo ============================================
pause
