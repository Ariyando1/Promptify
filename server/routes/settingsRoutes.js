// routes/settingsRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getSettings, updateSettings } = require('../controllers/settingsController');

// کانفیگ Multer برای ذخیره لوگو در پوشه uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `logo-${Date.now()}${ext}`);
  },
});

const upload = multer({ storage });

// مسیر عمومی برای فرانت‌ند و لندینگ
router.get('/settings', getSettings);

// مسیر ادمین برای ویرایش (در صورت داشتن میدل‌ور protect/isAdmin آن را اینجا اضافه کنید)
router.put('/admin/settings', upload.single('logo'), updateSettings);

module.exports = router;