# 🚀 البدء السريع - تشغيل التطبيق على الهاتف

## ⚡ 3 خطوات فقط!

### 1️⃣ تكوين IP (مرة واحدة فقط)

احصل على IP الكمبيوتر:
```bash
# Windows
ipconfig

# Mac/Linux  
ifconfig | grep "inet "
```

افتح: `mobile/src/config/api.js`  
غيّر السطر 29:
```javascript
return 'http://YOUR_IP_HERE:3000';  // مثال: 192.168.1.150
```

### 2️⃣ تشغيل Backend

```bash
cd quran-app-qaloon/backend
npm run dev
```

✅ يجب أن ترى: `الخادم يعمل على المنفذ 3000`

### 3️⃣ تشغيل التطبيق

في نافذة جديدة:
```bash
cd quran-app-qaloon/mobile
npm start
```

### 📱 على الهاتف

1. ثبّت [Expo Go](https://expo.dev/go)
2. تأكد من نفس WiFi
3. امسح QR Code في Terminal

---

## ✨ الميزات الجاهزة

- ✅ تصفح 30 سورة
- ✅ قراءة الآيات مع تنسيق جميل
- ✅ واجهة عربية كاملة مع RTL
- ✅ تصميم متجاوب للهواتف
- ✅ معالجة الأخطاء والتحميل
- ✅ Pull to Refresh
- ⏳ التسميع (واجهة جاهزة)
- ⏳ تتبع التقدم (واجهة جاهزة)

## 🆘 مشكلة؟

- راجع: `MOBILE-SETUP-GUIDE.md`
- تأكد من IP صحيح
- تحقق من Backend يعمل
- نفس شبكة WiFi

---

**🎉 استمتع بالتطبيق!**
