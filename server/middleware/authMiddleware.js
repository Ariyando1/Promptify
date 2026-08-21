const jwt = require('jsonwebtoken');

// میدل‌ویر اجباری (برای جاهایی که حتماً کاربر باید لاگین باشه)
const protect = (req, res, next) => {
  let token = req.headers.authorization;

  if (token && token.startsWith('Bearer')) {
    try {
      token = token.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'my_super_secret_key_12345');
      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({ message: 'توکن نامعتبر است' });
    }
  } else {
    return res.status(401).json({ message: 'دسترسی غیرمجاز، توکن یافت نشد' });
  }
};

// میدل‌ویر اختیاری (اگر لاگین بود اطلاعاتش رو می‌خونه، اگر نبود هم ارور نمیده)
const optionalAuth = (req, res, next) => {
  let token = req.headers.authorization;

  if (token && token.startsWith('Bearer')) {
    try {
      token = token.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'my_super_secret_key_12345');
      req.user = decoded;
    } catch (error) {
      // توکن خراب بود هم نادیده می‌گیریم تا کاربر مهمان باشه
    }
  }
  next();
};

module.exports = { protect, optionalAuth };