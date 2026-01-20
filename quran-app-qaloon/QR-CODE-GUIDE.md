# 📱 دليل QR Code - خطوة بخطوة

## ✅ تم تشغيل Expo بنجاح!

الآن يجب أن يظهر QR Code في Terminal.

---

## 🔍 أين أجد QR Code؟

### في Terminal الذي شغّلت فيه `npm start`:

يجب أن ترى شيئاً مثل هذا:

```
› Metro waiting on exp://192.168.1.100:8081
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

#### Android:
- افتح Google Play Store
- ابحث عن "Expo Go"
- أو استخدم الرابط: https://play.google.com/store/apps/details?id=host.exp.exponent

#### iOS:
- افتح App Store
- ابحث عن "Expo Go"
- أو استخدم الرابط: https://apps.apple.com/app/expo-go/id982107779

---

### 2. تأكد من الاتصال:

- ✅ هاتفك متصل بنفس شبكة WiFi التي يستخدمها الكمبيوتر
- ✅ Terminal يعرض QR Code
- ✅ Expo Go مثبت على هاتفك

---

### 3. امسح QR Code:

#### على Android:
1. افتح تطبيق Expo Go
2. اضغط على "Scan QR Code"
3. امسح QR Code من Terminal
4. انتظر حتى يتم تحميل التطبيق

#### على iOS:
1. افتح تطبيق الكاميرا
2. وجه الكاميرا نحو QR Code في Terminal
3. اضغط على الإشعار الذي يظهر
4. سيتم فتح Expo Go تلقائياً
5. انتظر حتى يتم تحميل التطبيق

---

## ⚠️ إذا لم يظهر QR Code:

### الحل 1: اضغط 'w' في Terminal
- اضغط حرف `w` في Terminal الذي شغّل `npm start`
- سيتم فتح Expo في المتصفح
- ستجد QR Code هناك

### الحل 2: استخدم Tunnel Mode
```powershell
cd mobile
npx expo start --tunnel
```

### الحل 3: إعادة التشغيل
```powershell
# أوقف العملية (Ctrl+C في Terminal)
# ثم أعد التشغيل
cd mobile
npm start -- --reset-cache
```

---

## 🎯 الأوامر السريعة:

```powershell
# تشغيل Expo (يظهر QR Code)
cd mobile
npm start

# تشغيل مع Tunnel (إذا كان QR Code لا يعمل)
npx expo start --tunnel

# فتح في المتصفح (اضغط 'w' بعد npm start)
# أو استخدم:
npx expo start --web

# فتح Android Emulator (اضغط 'a' بعد npm start)
# أو استخدم:
npx expo start --android
```

---

## ✅ التحقق من النجاح:

بعد مسح QR Code:
- ✅ يجب أن يبدأ تحميل التطبيق على هاتفك
- ✅ يجب أن ترى شاشة "الرئيسية" في التطبيق
- ✅ يجب أن يعمل التطبيق بشكل طبيعي

---

## 🆘 حل المشاكل:

### المشكلة: QR Code لا يظهر
**الحل:**
- انتظر قليلاً (قد يستغرق 10-15 ثانية)
- اضغط 'w' في Terminal
- أو استخدم `npx expo start --tunnel`

### المشكلة: لا يمكن مسح QR Code
**الحل:**
- تأكد أن Terminal كبير بما يكفي
- جرب تكبير Terminal
- أو اضغط 'w' لرؤيته في المتصفح

### المشكلة: التطبيق لا يتحمّل
**الحل:**
- تأكد أن هاتفك على نفس شبكة WiFi
- تأكد أن Expo Go مثبت
- جرب إعادة مسح QR Code

---

## 📞 المساعدة:

إذا استمرت المشكلة:
1. راجع ملف `TROUBLESHOOTING.md`
2. تأكد من تثبيت جميع المتطلبات
3. جرب Tunnel Mode: `npx expo start --tunnel`

---

**آخر تحديث**: $(Get-Date -Format "yyyy-MM-dd HH:mm")
