const express = require('express');
const router = express.Router();
const audioController = require('../controllers/audioController');

// الحصول على رابط التسجيل الصوتي للسورة
router.get('/surah/:surahNumber', audioController.getSurahAudio);

// الحصول على رابط التسجيل الصوتي للآية
router.get('/ayah/:surahNumber/:ayahNumber', audioController.getAyahAudio);

module.exports = router;
