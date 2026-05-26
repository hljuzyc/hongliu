@echo off
chcp 65001 > nul
title 红柳工作室 · 桌面版（开发模式）
cd /d "%~dp0"
call _set_env.bat

echo ============================================
echo   红柳工作室 · 桌面版（Electron 开发模式）
echo ============================================
echo   缓存位置：%~dp0.cache\
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [!] 未检测到 Node.js
    echo     请先到 https://nodejs.org/ 下载 LTS 版安装
    pause
    exit /b 1
)

if not exist "node_modules\electron" (
    echo [首次启动] 正在安装 Electron 依赖（约 100MB，需联网）…
    call npm install
    if errorlevel 1 (
        echo.
        echo [!] 安装失败，可换淘宝镜像后重试：
        echo     npm config set registry https://registry.npmmirror.com
        pause
        exit /b 1
    )
)

echo 启动桌面应用…
call npx electron .
