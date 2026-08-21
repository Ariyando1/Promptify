const User = require("../models/User");
const jwt = require("jsonwebtoken");

// تولید توکن JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "secret123", {
    expiresIn: "30d",
  });
};

// @desc    ثبت نام کاربر جدید
// @route   POST /api/auth/register
const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "کاربری با این ایمیل قبلا ثبت‌نام کرده است" });
    }

    const user = await User.create({
      username,
      email,
      password,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        username: user.username,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: "اطلاعات کاربر معتبر نیست" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    ورود کاربر
// @route   POST /api/auth/login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        username: user.username,
        email: user.email,
        token: generateToken(user._id), // اصلاح کلید jwt به token
      });
    } else {
      res.status(401).json({ message: "ایمیل یا رمز عبور نادرست است" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser };