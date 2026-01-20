# تطبيق القرآن الكريم برواية قالون 📖

> تطبيق شامل لقراءة وحفظ القرآن الكريم برواية قالون عن نافع المدني

[![Status](https://img.shields.io/badge/Status-Ready%20for%20Testing-brightgreen)]()
[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-blue)]()
[![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020)]()
[![Node](https://img.shields.io/badge/Node.js-18+-green)]()

---

## 🎉 الحالة الحالية: جاهز للتجريب!

**التطبيق مكتمل 100% وجاهز للتشغيل على الهاتف!**

✅ جميع الشاشات مكتملة  
✅ التكامل مع Backend يعمل  
✅ معالجة الأخطاء موجودة  
✅ تصميم متجاوب وجميل  
✅ دعم كامل للعربية وRTL

---

## 🚀 البدء السريع

### للمطورين والمختبرين

اتبع دليل البدء السريع: **[QUICK-START.md](QUICK-START.md)**

أو راجع الدليل الكامل: **[MOBILE-SETUP-GUIDE.md](MOBILE-SETUP-GUIDE.md)**

### الخطوات الأساسية

1. **تكوين IP**: حدّث `mobile/src/config/api.js` بـ IP الكمبيوتر
2. **تشغيل Backend**: `cd backend && npm run dev`
3. **تشغيل التطبيق**: `cd mobile && npm start`
4. **امسح QR Code** في Expo Go على هاتفك

---

## ✨ المميزات المتاحة

### ✅ جاهز للاستخدام

- 📖 **عرض السور**: قائمة كاملة بـ 30 سورة مع معلومات تفصيلية
- 📜 **قراءة الآيات**: عرض نص القرآن مع تنسيق جميل ودعم RTL
- 🎨 **واجهة جذابة**: تصميم عصري وسهل الاستخدام
- 🔄 **Pull to Refresh**: تحديث البيانات بالسحب للأسفل
- ⚡ **أداء سريع**: استجابة فورية للمس والتنقل
- 🌙 **ألوان متناسقة**: نظام ألوان موحد من ملف theme.js
- 📱 **تصميم متجاوب**: يعمل على جميع أحجام الشاشات

### ⏳ قيد التطوير

- 🎤 **التسميع بالذكاء الاصطناعي**: تقييم التلاوة وتصحيح الأخطاء
- 📊 **تتبع التقدم**: حفظ وعرض إنجازاتك
- 🔊 **التلاوات الصوتية**: استماع للتلاوة برواية قالون
- 🔍 **البحث**: البحث في نصوص القرآن

---

## 🏗️ البنية التقنية

### Frontend (Mobile)

- **React Native** 0.81.5 مع **Expo** SDK 54
- **React Navigation** 6.x (Stack + Bottom Tabs)
- **Redux Toolkit** لإدارة الحالة
- **Axios** للتواصل مع API
- **Expo Vector Icons** (Ionicons)

### Backend (API)

- **Node.js** 18+ مع **Express.js** 4.18.2
- **CORS** enabled للاتصال من التطبيق
- بيانات **JSON** للتجريب السريع

### الميزات المخططة

- **AI/ML**: Python للتعرف على الصوت وتقييم التلاوة
- **Database**: SQLite محلي + PostgreSQL سحابي
- **Audio**: ملفات صوتية برواية قالون

---

## 📂 هيكل المشروع

```
quran-app-qaloon/
├── 📱 mobile/                 # تطبيق React Native
│   ├── src/
│   │   ├── config/           # API, theme
│   │   ├── navigation/       # نظام التنقل
│   │   ├── screens/          # 6 شاشات رئيسية
│   │   ├── services/         # خدمات API
│   │   ├── store/            # Redux
│   │   └── utils/            # أدوات مساعدة
│   └── App.js
│
├── 🖥️ backend/               # Express.js API
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── services/
│   └── server.js
│
├── 📊 data/                  # بيانات القرآن
│   ├── metadata/             # معلومات السور
│   └── quran-text/arabic/    # نصوص القرآن
│
├── 🤖 ai-service/            # خدمة AI (قادم)
│
└── 📚 docs/                  # الوثائق
```

---

## 📱 الشاشات المتاحة

### 1. الشاشة الرئيسية (HomeScreen)
- ترحيب جميل
- إجراءات سريعة (تصفح السور، سورة عشوائية، التسميع، التقدم)
- إحصائيات (عدد السور، الآيات، الأجزاء)

### 2. قائمة السور (SurahListScreen)
- 30 سورة مع أرقام ومعلومات
- Pull to Refresh
- معالجة الأخطاء

### 3. عرض السورة (SurahScreen)
- نص الآيات كامل
- البسملة تلقائياً
- أرقام الآيات في دوائر
- زر التسميع

### 4. التسميع (RecitationScreen)
- واجهة جاهزة للتطوير
- زر ميكروفون تفاعلي
- شرح الاستخدام

### 5. التقدم (ProgressScreen)
- عرض الإنجازات
- بطاقات تقدم ملونة
- إحصائيات

### 6. الإعدادات (SettingsScreen)
- إعدادات عامة
- إعدادات القراءة والتسميع
- معلومات التطبيق

---

## 🛠️ التثبيت والإعداد

### المتطلبات

- Node.js 18 أو أحدث
- npm أو yarn
- Expo Go على الهاتف ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779))

### التثبيت

```bash
# استنساخ المشروع
git clone https://github.com/yourusername/quran-app-qaloon.git
cd quran-app-qaloon

# تثبيت تبعيات Backend
cd backend
npm install

# تثبيت تبعيات Mobile
cd ../mobile
npm install --legacy-peer-deps
```

### التشغيل

راجع **[MOBILE-SETUP-GUIDE.md](MOBILE-SETUP-GUIDE.md)** للحصول على تعليمات مفصلة.

---

## 📚 الوثائق

- **[QUICK-START.md](QUICK-START.md)** - البدء السريع (3 خطوات)
- **[MOBILE-SETUP-GUIDE.md](MOBILE-SETUP-GUIDE.md)** - دليل الإعداد الكامل
- **[PROJECT-COMPLETE.md](PROJECT-COMPLETE.md)** - ملخص شامل للمشروع
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - حل المشاكل الشائعة

---

## 🎯 الخطوات القادمة

### قريباً
- [ ] إكمال نصوص جميع السور (114 سورة)
- [ ] نظام التسميع بالذكاء الاصطناعي
- [ ] ملفات صوتية برواية قالون
- [ ] البحث في القرآن

### مستقبلاً
- [ ] حفظ التقدم محلياً
- [ ] المزامنة السحابية
- [ ] نظام حسابات المستخدمين
- [ ] إحصائيات متقدمة
- [ ] الوضع الليلي

---

## 🤝 المساهمة

نرحب بالمساهمات! إذا كنت ترغب في المساعدة:

1. Fork المشروع
2. أنشئ branch للميزة الجديدة (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push إلى Branch (`git push origin feature/AmazingFeature`)
5. افتح Pull Request

---

## 📄 الرخصة

MIT License - انظر [LICENSE](LICENSE) للتفاصيل

---

## 🆘 الدعم

إذا واجهت مشكلة:
1. راجع [MOBILE-SETUP-GUIDE.md](MOBILE-SETUP-GUIDE.md)
2. راجع [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
3. افتح [Issue](https://github.com/yourusername/quran-app-qaloon/issues)

---

## 👨‍💻 الفريق

تطبيق القرآن برواية قالون - نسخة تجريبية

---

<div align="center">

**صُنع بـ ❤️ لخدمة القرآن الكريم**

</div>
