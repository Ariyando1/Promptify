const express = require('express');
const router = express.Router();
const Prompt = require('../models/Prompt');

// ۱. دریافت تمام پرامپت‌ها
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category && category !== 'all') {
      query.category = category;
    }

    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    const prompts = await Prompt.find(query).sort({ createdAt: -1 });
    res.status(200).json(prompts);
  } catch (error) {
    res.status(500).json({ message: 'خطا در دریافت لیست پرامپت‌ها', error: error.message });
  }
});

// ۲. دریافت یک پرامپت بر اساس ID
router.get('/:id', async (req, res) => {
  try {
    const prompt = await Prompt.findById(req.params.id);
    if (!prompt) {
      return res.status(404).json({ message: 'پرامپت پیدا نشد' });
    }
    res.status(200).json(prompt);
  } catch (error) {
    res.status(500).json({ message: 'خطا در دریافت اطلاعات پرامپت', error: error.message });
  }
});

// ۳. ثبت پرامپت جدید
router.post('/', async (req, res) => {
  try {
    const { title, description, category, price, sampleOutput, sellerName, content } = req.body;

    const newPrompt = new Prompt({
      title,
      description,
      category,
      price: Number(price) || 0,
      sampleOutput,
      sellerName: sellerName || 'کاربر بازارچه',
      content,
    });

    const savedPrompt = await newPrompt.save();
    res.status(201).json(savedPrompt);
  } catch (error) {
    res.status(400).json({ message: 'خطا در ثبت پرامپت', error: error.message });
  }
});

// ⚠️ این خط بسیار مهم است:
module.exports = router;