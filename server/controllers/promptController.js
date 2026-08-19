const Prompt = require('../models/Prompt');

// دریافت همه پرامپت‌ها (با حذف یا نمایش content بسته به وضعیت لاگین)
exports.getPrompts = async (req, res) => {
  try {
    const isLoggedIn = Boolean(req.user);
    
    // اگر لاگین نیست، فیلد content فرستاده نمیشه
    const selectFields = isLoggedIn ? '' : '-content';
    const prompts = await Prompt.find().select(selectFields);

    res.json({
      isLoggedIn,
      count: prompts.length,
      prompts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// دریافت یک پرامپت خاص (برای مشاهده کامل نیازمند لاگینه)
exports.getPromptById = async (req, res) => {
  try {
    const prompt = await Prompt.findById(req.params.id);
    if (!prompt) {
      return res.status(404).json({ message: 'پرامپت پیدا نشد' });
    }
    res.json(prompt);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// افزودن پرامپت جدید (برای ثبت ۱۰ پرامپت اولیه)
exports.createPrompt = async (req, res) => {
  try {
    const { title, description, category, content, tags } = req.body;
    const prompt = await Prompt.create({ title, description, category, content, tags });
    res.status(201).json(prompt);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};