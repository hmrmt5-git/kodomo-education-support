@echo off
chcp 65001 >nul
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (
  echo Python 3 が見つかりません。WindowsターミナルでPythonをインストールしてください。
  pause
  exit /b 1
)
echo.
echo 子ども教育支援センター：ローカル試験サイト
echo http://127.0.0.1:8765/kodomo-education-support/
echo.
echo QA500件試験ページ
echo http://127.0.0.1:8765/kodomo-education-support/chat-preview.html
echo.
echo 起動後に上のURLをブラウザで開いてください。
echo 停止するにはCtrl+Cを押してください。
echo.
py -3 scripts\local-preview.py
pause
