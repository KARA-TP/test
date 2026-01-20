# 🚀 البدء السريع

## الطريقة السريعة (Windows)

### 1. تثبيت التبعيات
```bash
# افتح PowerShell في مجلد المشروع
cd quran-app-qaloon

# شغّل سكربت الإعداد
.\scripts\setup-project.bat
```

أو يدوياً:
```bash
# تثبيت تبعيات التطبيق
cd mobile
npm install

# تثبيت تبعيات الخادم
cd ..\backend
npm install
```

### 2. إعداد ملف البيئة
```bash
cd backend
copy config\env.example .env
```

### 3. تشغيل المشروع

**الطريقة الأولى: استخدام السكربتات**
```bash
# Terminal 1 - الخادم
.\scripts\start-backend.bat

# Terminal 2 - التطبيق
.\scripts\start-mobile.bat
```

**الطريقة الثانية: الأوامر المباشرة**
```bash
# Terminal 1 - الخادم
cd backend
npm run dev

# Terminal 2 - التطبيق
cd mobile
npm start
```

## ✅ التحقق من التشغيل

1. **الخادم**: افتح `http://localhost:3000` في المتصفح
2. **API**: افتح `http://localhost:3000/api/quran/surahs`
3. **التطبيق**: امسح QR Code في Terminal أو افتح المحاكي

## 📝 ملاحظات

- تأكد من تثبيت Node.js 18+
- افتح Terminal منفصل لكل جزء
- الخادم يجب أن يعمل قبل التطبيق

## 🆘 مشاكل شائعة

**المنفذ 3000 مستخدم:**
```bash
# غيّر المنفذ في backend/.env
PORT=3001
```

**npm install فشل:**
```bash
# حذف وإعادة التثبيت
rm -rf node_modules package-lock.json
npm install
```

**React Native لا يعمل:**
```bash
cd mobile
npm start -- --reset-cache
```
