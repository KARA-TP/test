const progressService = require('../services/progressService');

const getProgress = async (req, res) => {
  try {
    const progress = await progressService.getProgress();
    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: 'خطأ في جلب التقدم', message: error.message });
  }
};

const saveProgress = async (req, res) => {
  try {
    const progressData = req.body;
    const savedProgress = await progressService.saveProgress(progressData);
    res.json(savedProgress);
  } catch (error) {
    res.status(500).json({ error: 'خطأ في حفظ التقدم', message: error.message });
  }
};

const updateMemorization = async (req, res) => {
  try {
    const memorizationData = req.body;
    const updated = await progressService.updateMemorization(memorizationData);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'خطأ في تحديث الحفظ', message: error.message });
  }
};

module.exports = {
  getProgress,
  saveProgress,
  updateMemorization,
};
