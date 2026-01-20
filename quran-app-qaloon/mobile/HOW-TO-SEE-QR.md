# 📱 كيفية رؤية QR Code

## ✅ تم إعداد Expo بنجاح!

الآن يجب أن يظهر QR Code في Terminal عند تشغيل `npm start` أو `npx expo start`.

---

## 🚀 كيفية التشغيل:

### الخطوة 1: شغّل Expo
```powershell
cd mobile
npm start
```

أو:
```powershell
cd mobile
npx expo start
```

---

## 📱 ماذا يجب أن ترى في Terminal:

```
› Metro waiting on exp://192.168.x.x:8081
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)

┌──────────────────────────────────────────────────────────────┐
│                                                              │
│   ████████████████████████████████████████████████████████   │
│   ████████████████████████████████████████████████████████   │
│   ██  ▄▄▄▄▄  █ ▄▄▄▄▄ █ ▄▄▄▄▄ █ ▄▄▄▄▄ █ ▄▄▄▄▄ █ ▄▄▄▄▄  ██   │
│   ██  █   █  █ █   █ █ █   █ █ █   █ █ █   █ █ █   █  ██   │
│   ██  █▄▄▄█  █ █▄▄▄█ █ █▄▄▄█ █ █▄▄▄█ █ █▄▄▄█ █ █▄▄▄█  ██   │
│   ██  █   █  █ █   █ █ █   █ █ █   █ █ █   █ █ █   █  ██   │
│   ██  █▄▄▄█  █ █▄▄▄█ █ █▄▄▄█ █ █▄▄▄█ █ █▄▄▄█ █ █▄▄▄█  ██   │
│                                                              │
└──────────────────────────────────────────────────────────────┘

› Press a │ open Android
│         │ open iOS simulator
│         │ open web
```

---

## 📱 الخطوات التالية:

### 1. ثبت Expo Go على هاتفك:
- 📱 Android: [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
- 📱 iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)

### 2. تأكد من الاتصال:
- ✅ هاتفك متصل بنفس شبكة WiFi
- ✅ Terminal يعرض QR Code

### 3. امسح QR Code:
- **Android**: افتح Expo Go > Scan QR Code
- **iOS**: افتح تطبيق الكاميرا وامسح QR Code

---

## ⚠️ إذا لم يظهر QR Code:

### الحل 1: اضغط 'w' في Terminal
سيتم فتح Expo في المتصفح حيث يمكنك رؤية QR Code

### الحل 2: استخدم الأمر المباشر:
```powershell
npx expo start --tunnel
```

### الحل 3: إعادة التشغيل:
```powershell
# أوقف العملية (Ctrl+C)
# ثم أعد التشغيل
npm start -- --reset-cache
```

---

## 🎯 الأوامر السريعة:

```powershell
# تشغيل Expo
npm start

# تشغيل مع Tunnel (إذا كان QR Code لا يعمل)
npx expo start --tunnel

# فتح في المتصفح
# اضغط 'w' في Terminal بعد تشغيل npm start
```

---

## ✅ التحقق:

بعد مسح QR Code:
- ✅ يجب أن يبدأ تحميل التطبيق على هاتفك
- ✅ يجب أن ترى شاشة "الرئيسية" في التطبيق
- ✅ يجب أن يعمل التطبيق بشكل طبيعي

---

**ملاحظة**: إذا استمرت المشكلة، تأكد أن:
1. هاتفك على نفس شبكة WiFi
2. جدار الحماية لا يمنع الاتصال
3. Expo Go مثبت على هاتفك
