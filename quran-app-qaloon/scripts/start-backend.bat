@echo off
echo ====================================
echo تشغيل الخادم الخلفي
echo ====================================
cd ..\backend
echo تثبيت التبعيات...
call npm install
echo.
echo تشغيل الخادم...
call npm run dev
pause
