// controllers/settingsController.js
const SiteSettings = require('../models/SiteSettings');

// دریافت تنظیمات فعلی (عمومی - بدون نیاز به توکن)
exports.getSettings = async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    
    // اگر هنوز تنظیماتی ثبت نشده بود، یک سند پیش‌فرض می‌سازد
    if (!settings) {
      settings = await SiteSettings.create({});
    }

    res.status(200).json(settings);
  } catch (error) {
    res.status(500).json({ message: 'خطا در دریافت تنظیمات سایت', error: error.message });
  }
};

// به‌روزرسانی تنظیمات سایت (مخصوص ادمین)
exports.updateSettings = async (req, res) => {
  try {
    const { siteName, heroTitle, heroSubtitle, footerText } = req.body;

    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = new SiteSettings();
    }

    if (siteName) settings.siteName = siteName;
    if (heroTitle) settings.heroTitle = heroTitle;
    if (heroSubtitle) settings.heroSubtitle = heroSubtitle;
    if (footerText) settings.footerText = footerText;

    // اگر لوگوی جدید آپلود شده بود
    if (req.file) {
      settings.logoUrl = `/uploads/${req.file.filename}`;
    }

    await settings.save();

    res.status(200).json({
      message: 'تنظیمات با موفقیت به‌روزرسانی شد.',
      settings,
    });
  } catch (error) {
    res.status(500).json({ message: 'خطا در ذخیره‌سازی تغییرات', error: error.message });
  }
};