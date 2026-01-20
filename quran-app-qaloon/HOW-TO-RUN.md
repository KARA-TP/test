# 🚀 كيفية تشغيل التطبيق - دليل سريع

## ✅ الحالة الحالية

### الخادم (Backend)
- ✅ **يعمل الآن** على: http://localhost:3000
- ✅ API يعمل: http://localhost:3000/api/quran/surahs
- ✅ تم التحقق من التشغيل بنجاح

### التطبيق المحمول (Mobile)
- ✅ **Metro Bundler يعمل الآن**
- ⏭️ جاهز للاتصال بالجهاز

---

## 📱 الخطوة التالية: تشغيل التطبيق على الجهاز

### الطريقة 1: استخدام Expo Go (موصى به) ⭐

#### الخطوات:

1. **ثبت تطبيق Expo Go** على هاتفك:
   - 📱 Android: [تحميل من Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - 📱 iOS: [تحميل من App Store](https://apps.apple.com/app/expo-go/id982107779)

2. **تأكد من الاتصال:**
   - ✅ هاتفك متصل بنفس شبكة WiFi التي يستخدمها الكمبيوتر
   - ✅ الخادم يعمل (http://localhost:3000)
   - ✅ Metro Bundler يعمل

3. **امسح QR Code:**
   - افتح تطبيق Expo Go
   - اضغط على "Scan QR Code"
   - امسح QR Code الذي يظهر في Terminal
   - انتظر حتى يتم تحميل التطبيق

---

### الطريقة 2: استخدام المحاكي Android

#### المتطلبات:
- ✅ Android Studio مثبت
- ✅ Android Emulator يعمل

#### الخطوات:

1. **افتح Android Emulator** من Android Studio

2. **في Terminal جديد، شغّل:**
```powershell
cd "C:\Users\zazak\OneDrive\سطح المكتب\test\quran-app-qaloon\mobile"
npm run android
```

3. **انتظر حتى يتم بناء التطبيق وتشغيله**

---

### الطريقة 3: استخدام المحاكي iOS (على Mac فقط)

```powershell
cd "C:\Users\zazak\OneDrive\سطح المكتب\test\quran-app-qaloon\mobile"
npm run ios
```

---

## 🔍 التحقق من التشغيل

### الخادم:
افتح المتصفح واذهب إلى:
- ✅ http://localhost:3000 - يجب أن ترى: `{"message":"مرحباً بك في API تطبيق القرآن برواية قالون"}`
- ✅ http://localhost:3000/api/quran/surahs - يجب أن ترى قائمة السور

### التطبيق:
- ✅ يجب أن يفتح على الهاتف/المحاكي
- ✅ يجب أن ترى شاشة "الرئيسية"

---

## 🛠️ الأوامر المفيدة

### إعادة تشغيل الخادم:
```powershell
cd backend
npm run dev
```

### إعادة تشغيل التطبيق:
```powershell
cd mobile
npm start
```

### إعادة تشغيل مع مسح الكاش:
```powershell
cd mobile
npm start -- --reset-cache
```

### إيقاف الخادم:
- اضغط `Ctrl+C` في Terminal الخادم

### إيقاف التطبيق:
- اضغط `Ctrl+C` في Terminal التطبيق

---

## ⚠️ حل المشاكل الشائعة

### المشكلة: لا يظهر QR Code
**الحل:**
```powershell
cd mobile
npm start -- --reset-cache
```

### المشكلة: التطبيق لا يتصل بالخادم
**الحل:**
1. تأكد أن الخادم يعمل: http://localhost:3000
2. تأكد أن الهاتف على نفس شبكة WiFi
3. إذا استخدمت المحاكي، تأكد أن Emulator يعمل

### المشكلة: خطأ في الاتصال
**الحل:**
- تحقق من عنوان IP في Terminal
- قد تحتاج لتغيير `localhost` إلى IP الكمبيوتر في ملفات الإعداد

### المشكلة: المحاكي لا يعمل
**الحل:**
- تأكد أن Android Studio مثبت
- افتح Android Studio > Tools > Device Manager
- أنشئ Emulator جديد إذا لزم الأمر

---

## 📝 ملاحظات مهمة

1. **لا تغلق Terminal الخادم** - يجب أن يبقى يعمل
2. **لا تغلق Terminal التطبيق** - يجب أن يبقى يعمل
3. **الخادم يجب أن يعمل قبل التطبيق** - التطبيق يحتاج للاتصال بالخادم
4. **استخدم Terminal منفصل لكل جزء** - أو استخدم Terminal متعدد الألسنة

---

## 🎯 الخطوات التالية بعد التشغيل

1. ✅ الخادم يعمل
2. ✅ التطبيق يعمل
3. ⏭️ امسح QR Code أو افتح المحاكي
4. ⏭️ اختبر الميزات الأساسية
5. ⏭️ ابدأ في تطوير الميزات الجديدة

---

## 📚 مراجع إضافية

- `RUN.md` - دليل التشغيل الكامل والتفصيلي
- `QUICK-START.md` - البدء السريع
- `STATUS.md` - حالة المشروع الحالية
- `docs/` - الوثائق التفصيلية

---

**آخر تحديث**: $(Get-Date -Format "yyyy-MM-dd HH:mm")
