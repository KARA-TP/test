const quranService = require('../services/quranService');

const getSurahs = async (req, res) => {
  try {
    const surahs = await quranService.getSurahs();
    res.json(surahs);
  } catch (error) {
    res.status(500).json({ error: 'خطأ في جلب السور', message: error.message });
  }
};

const getSurah = async (req, res) => {
  try {
    const { surahNumber } = req.params;
    const surah = await quranService.getSurah(parseInt(surahNumber));
    res.json(surah);
  } catch (error) {
    res.status(500).json({ error: 'خطأ في جلب السورة', message: error.message });
  }
};

const search = async (req, res) => {
  try {
    const { q } = req.query;
    const results = await quranService.search(q);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'خطأ في البحث', message: error.message });
  }
};

module.exports = {
  getSurahs,
  getSurah,
  search,
};
