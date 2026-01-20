# 📱 دليل تشغيل التطبيق على الهاتف

## ✅ المتطلبات

1. **Node.js** (الإصدار 18 أو أحدث)
2. **npm** أو **yarn**
3. **Expo Go** على الهاتف:
   - [Android - Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)
4. **شبكة WiFi** - يجب أن يكون الهاتف والكمبيوتر على نفس الشبكة

## 🚀 خطوات التشغيل

### 1. تثبيت التبعيات

```bash
# الانتقال إلى مجلد المشروع
cd quran-app-qaloon

# تثبيت تبعيات Backend
cd backend
npm install

# تثبيت تبعيات Mobile
cd ../mobile
npm install --legacy-peer-deps
```

### 2. تكوين عنوان IP

**هام جداً**: يجب تحديث عنوان IP في التطبيق ليتطابق مع عنوان الكمبيوتر المحلي.

#### الطريقة التلقائية:

```bash
# من مجلد mobile
cd mobile
node get-local-ip.js
```

سيعرض لك السكريبت عنوان IP الخاص بك. انسخه.

#### الطريقة اليدوية:

**على Windows:**
```cmd
ipconfig
```
ابحث عن "IPv4 Address" تحت اتصال WiFi الخاص بك (مثال: `192.168.1.100`)

**على Mac/Linux:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```
أو
```bash
ip addr show | grep "inet " | grep -v 127.0.0.1
```

#### تحديث ملف التكوين:

افتح الملف: `mobile/src/config/api.js`

وقم بتحديث السطر:
```javascript
return 'http://192.168.1.100:3000'; // غير هذا إلى IP الخاص بك
```

إلى عنوان IP الذي حصلت عليه:
```javascript
return 'http://YOUR_IP_HERE:3000'; // مثال: http://192.168.1.150:3000
```

### 3. تشغيل Backend Server

في نافذة Terminal جديدة:

```bash
cd quran-app-qaloon/backend
npm run dev
```

يجب أن ترى رسالة:
```
🚀 Server running on http://localhost:3000
```

**لا تغلق هذه النافذة!**

### 4. تشغيل تطبيق الهاتف المحمول

في نافذة Terminal أخرى:

```bash
cd quran-app-qaloon/mobile
npm start
```

سيفتح Expo Dev Tools في المتصفح وسيظهر QR Code في Terminal.

### 5. فتح التطبيق على الهاتف

#### على Android:
1. افتح تطبيق **Expo Go**
2. اضغط على "Scan QR code"
3. امسح QR Code الذي يظهر في Terminal

#### على iOS:
1. افتح تطبيق **الكاميرا** العادي
2. وجه الكاميرا على QR Code
3. اضغط على الإشعار الذي يظهر لفتح في Expo Go

## 🐛 حل المشاكل الشائعة

### المشكلة: "Network response timed out"

**الحل:**
1. تأكد من أن الهاتف والكمبيوتر على نفس شبكة WiFi
2. تحقق من أن Backend يعمل (`http://localhost:3000`)
3. تأكد من تحديث عنوان IP بشكل صحيح في `api.js`
4. جرّب إيقاف Firewall مؤقتاً للتأكد أنه ليس يحجب الاتصال

### المشكلة: "Unable to resolve module"

**الحل:**
```bash
cd mobile
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm start -- --reset-cache
```

### المشكلة: QR Code لا يظهر

**الحل:**
```bash
# جرّب استخدام وضع tunnel
npm start -- --tunnel
```

### المشكلة: "Couldn't connect to backend"

**الحل:**
1. تحقق من أن Backend يعمل:
   ```bash
   curl http://localhost:3000/api/quran/surahs
   ```

2. اختبر من الهاتف:
   - افتح متصفح الهاتف
   - اذهب إلى: `http://YOUR_IP:3000/api/quran/surahs`
   - إذا لم يعمل، المشكلة في Firewall أو الشبكة

3. تحقق من Firewall:
   **Windows:**
   - Settings → Update & Security → Windows Security → Firewall & network protection
   - اسمح بـ Node.js من خلال الـ firewall

   **Mac:**
   - System Preferences → Security & Privacy → Firewall
   - اسمح بـ Node.js

## 🔧 الأوامر المفيدة

### إعادة تشغيل Backend:
```bash
cd backend
npm run dev
```

### إعادة تشغيل التطبيق مع مسح الكاش:
```bash
cd mobile
npm start -- --reset-cache
```

### فتح على محاكي Android:
```bash
cd mobile
npm run android
```

### فتح على محاكي iOS (Mac فقط):
```bash
cd mobile
npm run ios
```

### استخدام Tunnel (إذا كانت هناك مشاكل في الشبكة):
```bash
cd mobile
npm start -- --tunnel
```

## 📊 اختبار الاتصال

### 1. اختبار Backend:

```bash
curl http://localhost:3000/api/quran/surahs
```

يجب أن ترى قائمة بالسور.

### 2. اختبار من الشبكة المحلية:

```bash
curl http://YOUR_IP:3000/api/quran/surahs
```

### 3. اختبار من الهاتف:

افتح متصفح الهاتف واذهب إلى:
```
http://YOUR_IP:3000/api/quran/surahs
```

## 🎯 نصائح للتطوير

1. **Hot Reload**: التطبيق يدعم Hot Reload - أي تغيير في الكود سينعكس فوراً
2. **Shake للقائمة**: هز الهاتف لفتح قائمة المطور
3. **Console Logs**: شاهد الـ logs في Terminal حيث يعمل `npm start`
4. **Remote Debugging**: يمكنك تفعيل Remote Debugging من قائمة المطور

## 📱 الميزات المتاحة

- ✅ عرض قائمة السور
- ✅ عرض تفاصيل السورة
- ✅ التنقل بين الشاشات
- ✅ التحميل مع حالات الخطأ
- ✅ واجهة مستخدم متجاوبة
- ✅ دعم RTL للنصوص العربية
- ⏳ التسميع (قيد التطوير)
- ⏳ تتبع التقدم (قيد التطوير)

## 🆘 الحصول على المساعدة

إذا واجهت أي مشاكل:

1. تحقق من الـ logs في Terminal
2. راجع قسم "حل المشاكل" أعلاه
3. تأكد من أن جميع المتطلبات مثبتة
4. جرّب إعادة تشغيل كل من Backend والتطبيق

---

**آخر تحديث**: 2024-01-20
