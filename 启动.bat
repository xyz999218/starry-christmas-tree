@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

set "NODE_EXE="
where node >nul 2>nul
if not errorlevel 1 set "NODE_EXE=node"

if not defined NODE_EXE if exist "%USERPROFILE%\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe" set "NODE_EXE=%USERPROFILE%\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"
if not defined NODE_EXE if exist "C:\Users\apple\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe" set "NODE_EXE=C:\Users\apple\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"

if not defined NODE_EXE (
  echo.
  echo   没有找到 Node.js。
  echo   请先安装 Node.js 20 或更新版本：https://nodejs.org/
  echo.
  pause
  exit /b 1
)

if not exist "dist\index.html" (
  echo.
  echo   找不到 dist\index.html，页面还没有构建。
  echo   请在项目目录运行 pnpm install 和 pnpm run build。
  echo.
  pause
  exit /b 1
)

echo.
echo   正在点亮星夜圣诞树...
echo   浏览器会自动打开 http://127.0.0.1:4173
echo   关闭随后出现的最小化窗口即可停止服务。
echo.
start "StarryNightTree" /min "%NODE_EXE%" "%~dp0server.mjs" 4173 "%~dp0dist"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:4173"
exit /b 0
