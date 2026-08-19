const jwt = require('jsonwebtoken');

const optionalAuth = (req, res, next) => {
  let token = req.headers.authorization;

  if (token && token.startsWith('Bearer')) {
    try {
      token = token.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
    } catch (error) {
      // اگر توکن نامعتبر بود، صامتاً کاربر را مهمان فرض می‌کنیم
      req.user = null;
    }
  } else {
    req.user = null;
  }
  next();
};

module.exports = { optionalAuth };