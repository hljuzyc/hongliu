@echo off
chcp 65001 > nul
title 红柳工作室 · 重新生成图标
cd /d "%~dp0"

echo ============================================
echo   红柳工作室 · 重新生成全平台图标
echo ============================================
echo.
echo 想自定义图标？把你的图保存为 PNG 格式，
echo 重命名为 source.png，复制到 icons\ 目录下，
echo 再双击本脚本，所有平台图标会自动重生。
echo.
echo 推荐源图：1024×1024 透明背景 PNG
echo 不放也没关系，会用内置"红柳"占位图。
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [!] 未检测到 Node.js，请先安装 https://nodejs.org/
    pause
    exit /b 1
)

node tools\make-icons.js
echo.
echo ============================================
echo  下一步：双击 1_启动桌面版.bat 看效果
echo  打包过 EXE 的话，要重新跑 2_打包桌面安装包.bat 才会生效
echo ============================================
pause
