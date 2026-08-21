// server/models/User.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "نام کاربری الزامی است"],
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: [true, "ایمیل الزامی است"],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "رمز عبور الزامی است"],
      minlength: 6,
      select: false, // پنهان کردن پسورد در جواب‌ها
    },
    role: {
      type: String,
      enum: ["buyer", "seller"],
      default: "buyer",
    },
    wallet: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// هش کردن پسورد قبل از save
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// متد مقایسهٔ پسورد
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);