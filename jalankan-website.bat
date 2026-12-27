@echo off
title Website Resmi HMP ITS - Local Server (Versi 1)
color 0B
echo ===================================================================
echo     HIMPUNAN MAHASISWA PASCASARJANA ITS (HMP ITS)
echo     Folder aktif: %~dp0
echo ===================================================================
echo.
cd /d "%~dp0"

netstat -ano | findstr ":3000 " | findstr "LISTENING" >nul
if %ERRORLEVEL% EQU 0 (
    color 0E
    echo [PERINGATAN] Port 3000 sedang dipakai proses lain!
    echo Kemungkinan server lama masih berjalan.
    echo Tutup terminal/CMD lama tersebut (Ctrl + C), lalu jalankan ulang file ini.
    echo.
    pause
    exit /b 1
)

echo [1/2] Membuka peramban (browser) di http://localhost:3000 ...
start "" http://localhost:3000

echo [2/2] Memulai server Vite dari folder ini...
echo.
echo Catatan: Jangan tutup jendela ini selama Anda membuka website.
echo Tekan tombol Ctrl + C jika ingin mematikan server.
echo.
npm.cmd run dev -- --port 3000 --strictPort
pause
