const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '../../../data');

const getSurahs = async () => {
  try {
    const surahsData = fs.readFileSync(
      path.join(DATA_PATH, 'metadata/surahs.json'),
      'utf8'
    );
    return JSON.parse(surahsData);
  } catch (error) {
    throw new Error('فشل في قراءة بيانات السور');
  }
};

const getSurah = async (surahNumber) => {
  try {
    const surahData = fs.readFileSync(
      path.join(DATA_PATH, `quran-text/arabic/surah-${String(surahNumber).padStart(3, '0')}.json`),
      'utf8'
    );
    return JSON.parse(surahData);
  } catch (error) {
    throw new Error(`فشل في قراءة بيانات السورة ${surahNumber}`);
  }
};

const search = async (query) => {
  // سيتم تنفيذ البحث لاحقاً
  return [];
};

module.exports = {
  getSurahs,
  getSurah,
  search,
};
