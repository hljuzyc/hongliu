@echo off
chcp 65001 > nul
title 红柳工作室 · 打包 Windows 安装包
cd /d "%~dp0"
call _set_env.bat

echo ============================================
echo   红柳工作室 · 打包 Windows 桌面安装包
echo ============================================
echo   所有缓存重定向到 D 盘：%~dp0.cache\
echo   （C 盘空间紧张也不影响打包）
echo.
echo 这一步会生成 2 个文件，都在 dist-app\ 目录里：
echo   - 红柳工作室 Setup x.x.x.exe   ← 安装版（推荐发给别人）
echo   - 红柳工作室-便携版-x.x.x.exe   ← 免安装绿色版
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [!] 未检测到 Node.js，请先安装 https://nodejs.org/
    pause
    exit /b 1
)

if not exist "node_modules\electron-builder" (
    echo [首次打包] 正在安装依赖（约 200MB，需联网）…
    call npm install
    if errorlevel 1 (
        echo.
        echo [!] 安装失败，可换淘宝镜像后重试：
        echo     npm config set registry https://registry.npmmirror.com
        pause
        exit /b 1
    )
)

echo.
echo 开始打包（首次会自动下载 Electron 二进制约 100MB，需联网，慢慢等）…
echo.
call npx electron-builder --win --x64
if errorlevel 1 (
    echo.
    echo [!] 打包失败。常见原因：
    echo     1) 网络问题导致 Electron 下载失败 → 重试或换镜像
    echo     2) 磁盘空间不足 → dist-app 占用约 500MB
    pause
    exit /b 1
)

echo.
echo ============================================
echo  ✓ 打包完成！打开 dist-app 文件夹查看结果。
echo  双击 .exe 即可安装到电脑桌面。
echo ============================================
explorer dist-app
pause
