# تطبيق القرآن برواية قالون

تطبيق شامل لقراءة وحفظ القرآن الكريم برواية قالون عن نافع المدني.

## المميزات

- 📖 عرض نص القرآن برواية قالون
- 🔊 تشغيل التلاوات الصوتية
- 🎯 تقييم التلاوة في الوقت الفعلي باستخدام الذكاء الاصطناعي
- 📊 متابعة التقدم في الحفظ
- 🌙 واجهة مستخدم جميلة وسهلة الاستخدام
- 📱 يعمل بدون إنترنت

## التقنيات المستخدمة

- **Frontend**: React Native / Flutter
- **Backend**: Node.js / Python
- **Database**: SQLite (محلي) + PostgreSQL (سحابي)
- **AI/ML**: Python (التعرف على الصوت، اكتشاف الأخطاء)

## هيكل المشروع

```
quran-app-qaloon/
├── mobile/          # تطبيق الهاتف المحمول
├── backend/         # الخادم الخلفي (API)
├── ai-service/      # خدمة الذكاء الاصطناعي
├── data/            # بيانات القرآن (نص، صوت، ترجمات)
└── docs/            # الوثائق
```

## البدء

### المتطلبات

- Node.js 18+
- Python 3.9+
- React Native CLI أو Flutter SDK

### التثبيت

```bash
# تثبيت تبعيات التطبيق المحمول
cd mobile
npm install

# تثبيت تبعيات الخادم
cd ../backend
npm install

# تثبيت تبعيات خدمة AI
cd ../ai-service
pip install -r requirements.txt
```

## التطوير

```bash
# تشغيل التطبيق المحمول
cd mobile
npm start

# تشغيل الخادم
cd backend
npm run dev

# تشغيل خدمة AI
cd ai-service
python app.py
```

## الرخصة

MIT License

## المساهمة

نرحب بالمساهمات! يرجى فتح issue أو pull request.
