const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { sendOTPEmail } = require('../utils/sendEmail');

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// 📩 Send OTP
router.post('/send-otp', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email required' });

  const otp = generateOTP();
  const salt = await bcrypt.genSalt(10);
  const otpHash = await bcrypt.hash(otp, salt);

  let user = await User.findOne({ email });
  if (!user) user = new User({ email });

  user.otpHash = otpHash;
  user.otpExpiresAt = new Date(Date.now() + process.env.OTP_EXPIRE_MIN * 60000);
  user.isVerified = false;
  await user.save();

  await sendOTPEmail(email, otp);
  res.json({ message: 'OTP sent to email' });
});

// ✅ Verify OTP
router.post('/verify-otp', async (req, res) => {
  const { email, otp } = req.body;
  const user = await User.findOne({ email });

  if (!user || !user.otpHash)
    return res.status(400).json({ message: 'No OTP found for this user' });

  if (user.otpExpiresAt < new Date())
    return res.status(400).json({ message: 'OTP expired' });

  const isMatch = await bcrypt.compare(otp, user.otpHash);
  if (!isMatch)
    return res.status(400).json({ message: 'Invalid OTP' });

  user.isVerified = true;
  user.otpHash = undefined;
  await user.save();

  res.json({ message: 'Email verified successfully' });
});

module.exports = router;
