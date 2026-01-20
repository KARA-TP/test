const audioService = require('../services/audioService');

const getSurahAudio = async (req, res) => {
  try {
    const { surahNumber } = req.params;
    const audioInfo = await audioService.getSurahAudio(parseInt(surahNumber));
    res.json(audioInfo);
  } catch (error) {
    res.status(500).json({ error: 'خطأ في جلب التسجيل الصوتي', message: error.message });
  }
};

const getAyahAudio = async (req, res) => {
  try {
    const { surahNumber, ayahNumber } = req.params;
    const audioInfo = await audioService.getAyahAudio(
      parseInt(surahNumber),
      parseInt(ayahNumber)
    );
    res.json(audioInfo);
  } catch (error) {
    res.status(500).json({ error: 'خطأ في جلب التسجيل الصوتي', message: error.message });
  }
};

module.exports = {
  getSurahAudio,
  getAyahAudio,
};
