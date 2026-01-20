const path = require('path');

const DATA_PATH = path.join(__dirname, '../../../data');

const getSurahAudio = async (surahNumber) => {
  // سيتم تنفيذ جلب معلومات الصوت لاحقاً
  return {
    surahNumber,
    audioUrl: `/audio/surah-${String(surahNumber).padStart(3, '0')}.mp3`,
    reciter: 'قارئ 1',
  };
};

const getAyahAudio = async (surahNumber, ayahNumber) => {
  // سيتم تنفيذ جلب معلومات الصوت لاحقاً
  return {
    surahNumber,
    ayahNumber,
    audioUrl: `/audio/ayah-${String(surahNumber).padStart(3, '0')}-${String(ayahNumber).padStart(3, '0')}.mp3`,
    reciter: 'قارئ 1',
  };
};

module.exports = {
  getSurahAudio,
  getAyahAudio,
};
