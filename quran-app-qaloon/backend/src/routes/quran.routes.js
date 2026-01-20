const express = require('express');
const router = express.Router();
const quranController = require('../controllers/quranController');

// الحصول على قائمة السور
router.get('/surahs', quranController.getSurahs);

// الحصول على سورة محددة
router.get('/surahs/:surahNumber', quranController.getSurah);

// البحث في القرآن
router.get('/search', quranController.search);

module.exports = router;
