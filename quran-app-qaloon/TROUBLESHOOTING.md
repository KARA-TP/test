# 🔧 حل المشاكل الشائعة

## ❌ خطأ: EADDRINUSE - المنفذ مستخدم

### المشكلة:
```
error listen EADDRINUSE: address already in use :::8081
```

### الحل السريع:
```powershell
# إيقاف جميع عمليات Node.js
taskkill /F /IM node.exe

# ثم أعد تشغيل التطبيق
cd mobile
npm start
```

### الحل التفصيلي:

1. **إيجاد العملية التي تستخدم المنفذ:**
```powershell
netstat -ano | findstr :8081
```

2. **إيقاف العملية:**
```powershell
taskkill /PID [رقم_العملية] /F
```

3. **أو إيقاف جميع عمليات Node.js:**
```powershell
taskkill /F /IM node.exe
```

4. **استخدام منفذ آخر:**
```powershell
npm start -- --port 8082
```

---

## ❌ خطأ: الخادم لا يعمل

### المشكلة:
- لا يمكن الوصول إلى http://localhost:3000

### الحل:
```powershell
# تأكد أن الخادم يعمل
cd backend
npm run dev
```

### التحقق:
افتح المتصفح واذهب إلى: http://localhost:3000

---

## ❌ خطأ: npm install فشل

### المشكلة:
- أخطاء في تثبيت التبعيات

### الحل:
```powershell
# حذف node_modules وإعادة التثبيت
rm -rf node_modules
rm package-lock.json
npm install
```

### للتطبيق المحمول:
```powershell
cd mobile
npm install --legacy-peer-deps
```

---

## ❌ خطأ: React Native لا يعمل

### المشكلة:
- التطبيق لا يفتح أو أخطاء في Metro Bundler

### الحل:
```powershell
cd mobile
npm start -- --reset-cache
```

---

## ❌ خطأ: لا يظهر QR Code

### المشكلة:
- QR Code لا يظهر في Terminal

### الحل:
```powershell
cd mobile
npm start -- --reset-cache
```

### أو:
```powershell
# إيقاف جميع عمليات Node.js
taskkill /F /IM node.exe

# ثم أعد التشغيل
cd mobile
npm start
```

---

## ❌ خطأ: التطبيق لا يتصل بالخادم

### المشكلة:
- التطبيق لا يمكنه الاتصال بـ API

### الحل:

1. **تأكد أن الخادم يعمل:**
```powershell
cd backend
npm run dev
```

2. **تحقق من العنوان:**
- افتح http://localhost:3000 في المتصفح
- يجب أن ترى رسالة ترحيب

3. **تحقق من الشبكة:**
- تأكد أن الهاتف على نفس شبكة WiFi
- إذا استخدمت المحاكي، تأكد أنه يعمل

4. **تحقق من ملفات الإعداد:**
- تأكد أن `API_BASE_URL` صحيح في ملفات الإعداد

---

## ❌ خطأ: المحاكي لا يعمل

### المشكلة:
- Android Emulator لا يفتح

### الحل:

1. **افتح Android Studio:**
   - Tools > Device Manager
   - أنشئ Emulator جديد إذا لزم الأمر

2. **شغّل Emulator يدوياً:**
   - من Android Studio

3. **ثم شغّل التطبيق:**
```powershell
cd mobile
npm run android
```

---

## ✅ نصائح عامة

### قبل تشغيل المشروع:

1. **تحقق من عمليات Node.js:**
```powershell
Get-Process node -ErrorAction SilentlyContinue
```

2. **أوقف العمليات القديمة:**
```powershell
taskkill /F /IM node.exe
```

3. **تحقق من المنافذ:**
```powershell
netstat -ano | findstr :3000
netstat -ano | findstr :8081
```

### عند مواجهة مشاكل:

1. **أوقف كل شيء:**
```powershell
taskkill /F /IM node.exe
```

2. **امسح الكاش:**
```powershell
cd mobile
npm start -- --reset-cache
```

3. **أعد التثبيت:**
```powershell
rm -rf node_modules
npm install
```

---

## 📞 الحصول على المساعدة

إذا استمرت المشكلة:

1. تحقق من ملفات السجلات (logs)
2. راجع الوثائق في مجلد `docs/`
3. تأكد من تثبيت جميع المتطلبات

---

**آخر تحديث**: $(Get-Date -Format "yyyy-MM-dd HH:mm")
