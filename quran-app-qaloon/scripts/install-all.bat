@echo off
echo ====================================
echo تثبيت جميع التبعيات
echo ====================================
echo.

echo [1/3] تثبيت تبعيات التطبيق المحمول...
cd ..\mobile
call npm install
echo.

echo [2/3] تثبيت تبعيات الخادم...
cd ..\backend
call npm install
echo.

echo [3/3] تثبيت تبعيات خدمة AI...
cd ..\ai-service
pip install -r requirements.txt
echo.

echo ====================================
echo تم التثبيت بنجاح!
echo ====================================
pause
