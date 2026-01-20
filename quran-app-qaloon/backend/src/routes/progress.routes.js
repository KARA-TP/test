const express = require('express');
const router = express.Router();
const progressController = require('../controllers/progressController');

// الحصول على تقدم المستخدم
router.get('/', progressController.getProgress);

// حفظ تقدم المستخدم
router.post('/', progressController.saveProgress);

// تحديث تقدم الحفظ
router.put('/memorization', progressController.updateMemorization);

module.exports = router;
