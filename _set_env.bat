@echo off
rem 把所有 npm/electron 相关的缓存和临时文件都重定向到 D 盘
rem 由其它 .bat 通过 "call _set_env.bat" 引入

set "TMP=%~dp0.cache\temp"
set "TEMP=%~dp0.cache\temp"
set "ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/"
set "ELECTRON_BUILDER_BINARIES_MIRROR=https://npmmirror.com/mirrors/electron-builder-binaries/"
set "ELECTRON_CACHE=%~dp0.cache\electron"
set "ELECTRON_BUILDER_CACHE=%~dp0.cache\electron-builder"
set "npm_config_cache=%~dp0.cache\npm"

if not exist "%TMP%" mkdir "%TMP%" 2>nul
if not exist "%ELECTRON_CACHE%" mkdir "%ELECTRON_CACHE%" 2>nul
if not exist "%ELECTRON_BUILDER_CACHE%" mkdir "%ELECTRON_BUILDER_CACHE%" 2>nul
if not exist "%npm_config_cache%" mkdir "%npm_config_cache%" 2>nul
