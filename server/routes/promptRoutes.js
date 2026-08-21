const express = require('express');
const router = express.Router();
const { getPrompts, getPromptById, createPrompt } = require('../controllers/promptController');
const { protect, optionalAuth } = require('../middleware/authMiddleware');

// دریافت لیست پرامپت‌ها
router.get('/', optionalAuth, getPrompts);

// دریافت یک پرامپت خاص
router.get('/:id', optionalAuth, getPromptById);

// ساخت پرامپت جدید (نیازمند لاگین)
router.post('/', protect, createPrompt);

module.exports = router;