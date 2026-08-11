const mongoose = require('mongoose');

const promptSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'عنوان پرامپت الزامی است'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'توضیحات پرامپت الزامی است'],
    },
    category: {
      type: String,
      required: [true, 'دسته‌بندی الزامی است'],
      enum: ['ChatGPT', 'Midjourney', 'Claude', 'DALL-E', 'General'],
    },
    price: {
      type: Number,
      default: 0, // صفر یعنی رایگان
    },
    sampleOutput: {
      type: String, // آدرس تصویر نمونه خروجی (اختیاری)
      default: null,
    },
    sellerName: {
      type: String,
      default: 'کاربر ناشناس',
    },
    content: {
      type: String,
      required: [true, 'متن اصلی پرامپت الزامی است'],
    },
    rating: {
      type: Number,
      default: 5.0,
    },
    salesCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true, // خودکار createdAt و updatedAt می‌سازد
  }
);

module.exports = mongoose.model('Prompt', promptSchema);