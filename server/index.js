const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const promptRoutes = require("./routes/promptRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/prompts", promptRoutes);

// 404 Route Handler
app.use((req, res, next) => {
  res.status(404).json({ message: "مسیر مورد نظر یافت نشد" });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "خطای داخلی سرور رخ داده است" });
});

// Database Connection
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("خطا: آدرس دیتابیس (MONGO_URI) در فایل .env یافت نشد!");
} else {
  mongoose
    .connect(MONGO_URI)
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch((err) => {
      console.error("MongoDB Connection Error:", err.message);
      console.error("راهنمایی: احتمالاً IP شما در پنل MongoDB Atlas (Network Access) ثبت نشده یا آدرس کلستر اشتباه است.");
    });
}

// Server Start
const PORT = process.env.PORT || 5500;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// در فایل server.js یا app.js

const path = require('path');
const settingsRoutes = require('./routes/settingsRoutes');

// سرو کردن پوشه فایل‌های آپلود شده (برای دسترسی فرانت به عکس لوگو)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// مسیرهای API تنظیمات
app.use('/api', settingsRoutes);