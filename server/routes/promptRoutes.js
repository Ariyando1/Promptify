const express = require('express');
const router = express.Router();
const { getPrompts, getPromptById, createPrompt } = require('../controllers/promptController');
const { protect } = require('../middleware/authMiddleware');
const { optionalAuth } = require('../middleware/optionalAuth');

// لیست عمومی + تشخیص لاگین
router.get('/', optionalAuth, getPrompts);

// مشاهده تک پرامپت (نیاز به لاگین)
router.get('/:id', protect, getPromptById);

// ثبت پرامپت جدید
router.post('/', createPrompt);

module.exports = router;