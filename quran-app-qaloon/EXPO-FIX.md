# 🔴 حل مشكلة الشاشة الحمراء في Expo Go

## 📋 المشاكل الشائعة وحلولها

### ✅ التحديثات التي تمت
تم إصلاح المشاكل التالية في الكود:
1. ✅ تحديث `babel.config.js` للعمل مع Expo بشكل صحيح
2. ✅ تحسين ملف `api.js` مع تعليمات واضحة

---

## 🚀 الخطوات الكاملة لحل المشكلة

### 1️⃣ سحب آخر التحديثات من GitHub

```bash
# في مجلد المشروع الرئيسي
cd quran-app-qaloon
git pull origin main
```

### 2️⃣ حذف node_modules وإعادة التثبيت

```bash
cd mobile

# حذف المجلدات القديمة
rm -rf node_modules
rm package-lock.json

# إعادة تثبيت التبعيات
npm install
```

### 3️⃣ تحديث عنوان IP في ملف API

**📍 الخطوة الأهم:**

1. **احصل على IP الكمبيوتر:**

**في Windows:**
```cmd
ipconfig
```
ابحث عن `IPv4 Address` تحت `Wireless LAN adapter Wi-Fi`  
مثال: `192.168.1.150`

**في Mac/Linux:**
```bash
ifconfig | grep "inet "
# أو
ip addr show
```

2. **عدّل ملف الإعدادات:**

افتح: `mobile/src/config/api.js`

غيّر السطر 13:
```javascript
const YOUR_COMPUTER_IP = '192.168.1.150'; // 🔴 ضع IP الكمبيوتر هنا
```

**⚠️ مهم جداً:** استبدل `192.168.1.150` بـ IP الكمبيوتر الخاص بك!

### 4️⃣ تشغيل Backend (الخادم)

```bash
# في نافذة Terminal جديدة
cd quran-app-qaloon/backend
npm run dev
```

**✅ تحقق من النجاح:**
- يجب أن ترى رسالة: `الخادم يعمل على المنفذ 3000`
- افتح المتصفح: http://localhost:3000
- يجب أن ترى رسالة ترحيب

### 5️⃣ مسح الكاش وإعادة تشغيل Expo

```bash
# في نافذة Terminal جديدة
cd quran-app-qaloon/mobile

# مسح الكاش
npx expo start --clear

# إذا لم يعمل، جرب:
npm start -- --reset-cache
```

### 6️⃣ فتح التطبيق على الهاتف

1. **تأكد أن Expo Go مثبت على هاتفك**
   - [Android - Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

2. **تأكد أن الهاتف والكمبيوتر على نفس WiFi**

3. **امسح QR Code** الظاهر في Terminal

---

## 🔍 الأخطاء الشائعة وحلولها

### ❌ خطأ: "Unable to resolve module"

**السبب:** مشكلة في node_modules أو babel config

**الحل:**
```bash
cd mobile
rm -rf node_modules
rm package-lock.json
npm install
npx expo start --clear
```

### ❌ خطأ: "Network request failed"

**السبب:** عنوان IP خاطئ أو Backend لا يعمل

**الحل:**
1. تحقق من IP في `mobile/src/config/api.js`
2. تأكد أن Backend يعمل (`cd backend && npm run dev`)
3. تأكد أن الهاتف والكمبيوتر على نفس WiFi
4. جرب فتح `http://YOUR_IP:3000` من متصفح الهاتف

### ❌ خطأ: "Invariant Violation" أو شاشة حمراء

**السبب:** مشكلة في Redux أو Navigation

**الحل:**
```bash
cd mobile
npm install @reduxjs/toolkit react-redux
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npm install react-native-gesture-handler react-native-reanimated react-native-screens react-native-safe-area-context
npx expo start --clear
```

### ❌ خطأ: "Metro Bundler failed"

**السبب:** عملية Node.js قديمة تعمل في الخلفية

**الحل:**

**في Windows:**
```cmd
taskkill /F /IM node.exe
cd mobile
npm start
```

**في Mac/Linux:**
```bash
killall node
cd mobile
npm start
```

---

## 🧪 اختبار الحل

### اختبار 1: تحقق من Backend
```bash
# في Terminal
curl http://localhost:3000
```
**النتيجة المتوقعة:** رسالة ترحيب JSON

### اختبار 2: تحقق من API
```bash
curl http://localhost:3000/api/quran/surahs
```
**النتيجة المتوقعة:** قائمة بالسور (JSON array)

### اختبار 3: تحقق من IP
```bash
# اختبر من متصفح الهاتف
http://YOUR_IP:3000
```
**النتيجة المتوقعة:** رسالة ترحيب

---

## 📱 الخطوات النهائية

### التسلسل الصحيح للتشغيل:

1. **ابدأ Backend أولاً:**
```bash
cd quran-app-qaloon/backend
npm run dev
```

2. **انتظر حتى يعمل Backend (2-3 ثواني)**

3. **في نافذة جديدة، شغّل Expo:**
```bash
cd quran-app-qaloon/mobile
npx expo start
```

4. **امسح QR Code من هاتفك**

---

## 🆘 إذا لم تحل المشكلة

### خيار 1: استخدم Tunnel Mode

```bash
cd mobile
npx expo start --tunnel
```

هذا يستخدم Expo's tunneling service (لا يحتاج نفس WiFi)

### خيار 2: استخدم محاكي

**Android:**
1. افتح Android Studio
2. شغّل Android Emulator
3. في Terminal: `npm run android`

**iOS (فقط على Mac):**
1. شغّل Simulator
2. في Terminal: `npm run ios`

### خيار 3: راجع اللوقات

```bash
# في mobile Terminal
# اضغط 'd' لفتح developer menu
# اختر 'Toggle Element Inspector'
```

---

## 📋 checklist نهائي

قبل تشغيل التطبيق، تحقق من:

- [ ] تم سحب آخر تحديثات من GitHub
- [ ] تم حذف node_modules وإعادة npm install
- [ ] تم تحديث IP في `mobile/src/config/api.js`
- [ ] Backend يعمل على http://localhost:3000
- [ ] الهاتف والكمبيوتر على نفس WiFi
- [ ] Expo Go مثبت على الهاتف
- [ ] تم مسح الكاش (`--clear`)

---

## 💡 نصائح مهمة

1. **دائماً شغّل Backend قبل Mobile**
2. **تأكد من IP صحيح في كل مرة تغير الشبكة**
3. **استخدم `--clear` عند مواجهة أخطاء غريبة**
4. **اقرأ رسالة الخطأ بالكامل** - غالباً تحتوي على الحل

---

## 🎉 النجاح!

عندما يعمل التطبيق بنجاح، ستشاهد:
- ✅ شاشة رئيسية باللون الأزرق الداكن
- ✅ "القرآن الكريم - برواية قالون" في الأعلى
- ✅ 4 أزرار رئيسية (تصفح السور، سورة عشوائية، التسميع، التقدم)
- ✅ إحصائيات في الأسفل (30 سورة، 6236 آية)

**🎊 مبروك! التطبيق يعمل الآن!**

---

**آخر تحديث:** 2026-01-21
**الإصدار:** 1.0.1 - Expo Fix
