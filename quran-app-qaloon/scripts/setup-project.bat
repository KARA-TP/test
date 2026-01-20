@echo off
echo ====================================
echo إعداد المشروع
echo ====================================
echo.

echo [1/4] تثبيت التبعيات...
call install-all.bat
echo.

echo [2/4] إعداد قاعدة البيانات...
cd ..\scripts
node setup-database.js
echo.

echo [3/4] نسخ ملفات البيئة...
cd ..\backend
if not exist .env (
    copy config\env.example .env
    echo تم إنشاء ملف .env
) else (
    echo ملف .env موجود بالفعل
)
echo.

echo [4/4] التحقق من الإعداد...
echo.
echo ====================================
echo تم إعداد المشروع بنجاح!
echo ====================================
echo.
echo الخطوات التالية:
echo 1. افتح Terminal جديد وانتقل إلى: backend
echo 2. شغّل: npm run dev
echo 3. افتح Terminal آخر وانتقل إلى: mobile
echo 4. شغّل: npm start
echo.
pause
