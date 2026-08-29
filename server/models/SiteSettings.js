// models/SiteSettings.js
const mongoose = require('mongoose');

const siteSettingsSchema = new mongoose.Schema(
  {
    siteName: {
      type: String,
      default: 'پرامپتیفای',
    },
    heroTitle: {
      type: String,
      default: 'مرجع خرید و فروش پرامپت‌های هوش مصنوعی',
    },
    heroSubtitle: {
      type: String,
      default: 'بهترین پرامپت‌ها را برای مدل‌های مختلف پیدا کنید یا پرامپت‌های خود را به فروش برسانید.',
    },
    footerText: {
      type: String,
      default: 'تمامی حقوق برای پرامپتیفای محفوظ است.',
    },
    logoUrl: {
      type: String,
      default: '/uploads/logo-default.png',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);