@echo off
title Build Website HMP ITS untuk Hosting Server ITS (Versi 2)
color 0A
echo ===================================================================
echo     HIMPUNAN MAHASISWA PASCASARJANA ITS (HMP ITS)
echo     Membuat Berkas Produksi Siap Hosting (Versi 2)
echo ===================================================================
echo.
cd /d "%~dp0"

echo Menjalankan proses kompilasi aset statis...
npm.cmd run build
echo.
if %ERRORLEVEL% EQU 0 (
    echo ===================================================================
    echo   BERHASIL! Berkas siap hosting berada di dalam folder:
    echo   D:\Web_HMP_ITS\dist\
    echo.
    echo   Folder 'dist' ini berisi index.html dan assets/ teroptimasi
    echo   yang siap diunggah ke cPanel / web server ITS.
    echo ===================================================================
) else (
    echo [ERROR] Terjadi kendala saat build. Silakan periksa pesan error di atas.
)
pause

