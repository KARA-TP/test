# دليل تشغيل المشروع

## 📋 المتطلبات الأساسية

قبل تشغيل المشروع، تأكد من تثبيت:

1. **Node.js** (الإصدار 18 أو أحدث)
   ```bash
   node --version
   ```

2. **npm** (يأتي مع Node.js)
   ```bash
   npm --version
   ```

3. **Python** (للخدمة AI - اختياري في البداية)
   ```bash
   python --version
   ```

## 🚀 خطوات التشغيل

### الخطوة 1: تثبيت التبعيات

#### أ) تثبيت تبعيات التطبيق المحمول
```bash
cd mobile
npm install
```

#### ب) تثبيت تبعيات الخادم
```bash
cd ../backend
npm install
```

#### ج) تثبيت تبعيات خدمة AI (اختياري)
```bash
cd ../ai-service
pip install -r requirements.txt
```

### الخطوة 2: إعداد ملفات البيئة

#### للخادم:
```bash
cd backend
copy config\env.example .env
```

ثم عدّل ملف `.env` وأضف القيم المطلوبة:
```
PORT=3000
NODE_ENV=development
DATABASE_URL=sqlite:./data/database.db
```

### الخطوة 3: تشغيل المشروع

#### الطريقة الأولى: تشغيل كل جزء على حدة

**1. تشغيل الخادم (Terminal 1):**
```bash
cd backend
npm run dev
```
أو للتشغيل العادي:
```bash
npm start
```

**2. تشغيل التطبيق المحمول (Terminal 2):**
```bash
cd mobile
npm start
```

**3. تشغيل خدمة AI (Terminal 3 - اختياري):**
```bash
cd ai-service
python app.py
```

#### الطريقة الثانية: استخدام السكربتات المساعدة

استخدم الملفات الموجودة في مجلد `scripts/`:
- `start-backend.bat` - لتشغيل الخادم
- `start-mobile.bat` - لتشغيل التطبيق
- `start-all.bat` - لتشغيل كل شيء

## 📱 تشغيل التطبيق على الجهاز

### Android:
```bash
cd mobile
npm run android
```

### iOS (على Mac فقط):
```bash
cd mobile
npm run ios
```

## 🔍 التحقق من التشغيل

### الخادم:
افتح المتصفح واذهب إلى:
```
http://localhost:3000
```

يجب أن ترى رسالة ترحيب.

### API:
اختبر الـ API:
```
http://localhost:3000/api/quran/surahs
```

### التطبيق المحمول:
- افتح تطبيق Expo Go على هاتفك
- امسح QR Code الذي يظهر في Terminal
- أو افتح المحاكي (Android Studio / Xcode)

## 🛠️ حل المشاكل الشائعة

### مشكلة: `npm install` فشل
**الحل:**
```bash
# حذف node_modules وإعادة التثبيت
rm -rf node_modules
rm package-lock.json
npm install
```

### مشكلة: المنفذ 3000 مستخدم
**الحل:**
```bash
# غيّر المنفذ في ملف .env
PORT=3001
```

### مشكلة: React Native لا يعمل
**الحل:**
```bash
cd mobile
npm start -- --reset-cache
```

### مشكلة: قاعدة البيانات غير موجودة
**الحل:**
```bash
cd scripts
node setup-database.js
```

## 📝 ملاحظات مهمة

1. **الخادم يجب أن يعمل قبل التطبيق** - التطبيق يحتاج للاتصال بالخادم
2. **افتح Terminal منفصل لكل جزء** - أو استخدم Terminal متعدد الألسنة
3. **تأكد من وجود البيانات** - ضع ملفات القرآن في مجلد `data/`
4. **المنفذ 3000** - تأكد أنه غير مستخدم من تطبيق آخر

## 🎯 أوامر سريعة

```bash
# تشغيل الخادم فقط
cd backend && npm run dev

# تشغيل التطبيق فقط
cd mobile && npm start

# تشغيل كل شيء (يحتاج 3 Terminals)
# Terminal 1:
cd backend && npm run dev
# Terminal 2:
cd mobile && npm start
# Terminal 3:
cd ai-service && python app.py
```

## ✅ التحقق من أن كل شيء يعمل

1. ✅ الخادم يعمل على `http://localhost:3000`
2. ✅ API يعمل على `http://localhost:3000/api/quran/surahs`
3. ✅ التطبيق المحمول يعمل ويظهر QR Code
4. ✅ يمكنك الاتصال بالخادم من التطبيق
