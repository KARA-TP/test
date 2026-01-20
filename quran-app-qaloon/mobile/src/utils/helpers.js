// تنسيق رقم السورة
export const formatSurahNumber = (number) => {
  return String(number).padStart(3, '0');
};

// تنسيق رقم الآية
export const formatAyahNumber = (number) => {
  return String(number).padStart(3, '0');
};

// الحصول على اسم السورة بالعربية
export const getSurahNameArabic = (surahNumber, surahs) => {
  const surah = surahs.find((s) => s.number === surahNumber);
  return surah ? surah.nameArabic : '';
};

// حساب النسبة المئوية للتقدم
export const calculateProgressPercentage = (completed, total) => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};

// تنسيق الوقت (ثواني إلى MM:SS)
export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
};
