@echo off
chcp 65001 > nul
title 红柳工作室 · 启动手机访问局域网服务
cd /d "%~dp0"

echo ============================================
echo   红柳工作室 · 手机访问（局域网模式）
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [!] 未检测到 Node.js，请先安装 https://nodejs.org/
    pause
    exit /b 1
)

echo 本机局域网 IP：
ipconfig | findstr /R /C:"IPv4.*: " | findstr /V /C:"127.0.0.1"
echo.
echo ▶ 操作步骤：
echo   1. 让手机连上和电脑同一个 Wi-Fi
echo   2. 手机浏览器访问：  http://本机IP:8080/红柳平台.html
echo      例如：           http://192.168.1.100:8080/红柳平台.html
echo   3. 手机浏览器菜单 → "添加到主屏幕"，桌面就有红柳图标了
echo.
echo 服务器启动中…（按 Ctrl+C 关闭）
echo --------------------------------------------
echo.

node tools\local-server.js
pause
