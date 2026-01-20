@echo off
echo ====================================
echo تشغيل التطبيق المحمول
echo ====================================
cd ..\mobile
echo تثبيت التبعيات...
call npm install
echo.
echo تشغيل Metro Bundler...
call npm start
pause
