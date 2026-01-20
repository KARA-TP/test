# وثائق API

## Base URL
```
http://localhost:3000/api
```

## Endpoints

### القرآن

#### GET /quran/surahs
الحصول على قائمة السور

**Response:**
```json
[
  {
    "number": 1,
    "name": "الفاتحة",
    "numberOfAyahs": 7
  }
]
```

#### GET /quran/surahs/:surahNumber
الحصول على سورة محددة

**Parameters:**
- `surahNumber` (number): رقم السورة

**Response:**
```json
{
  "number": 1,
  "name": "الفاتحة",
  "ayahs": [
    {
      "number": 1,
      "text": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
    }
  ]
}
```

### الصوت

#### GET /audio/surah/:surahNumber
الحصول على رابط التسجيل الصوتي للسورة

**Parameters:**
- `surahNumber` (number): رقم السورة

**Response:**
```json
{
  "surahNumber": 1,
  "audioUrl": "/audio/surah-001.mp3",
  "reciter": "قارئ 1"
}
```

### التقدم

#### GET /progress
الحصول على تقدم المستخدم

#### POST /progress
حفظ تقدم المستخدم

**Body:**
```json
{
  "surahNumber": 1,
  "ayahNumber": 5,
  "completed": true
}
```
