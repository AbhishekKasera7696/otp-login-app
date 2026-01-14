const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

async function sendOTPEmail(toEmail, otp) {
  const mailOptions = {
    from: '"MERN OTP App" <abhi07kasera@gmail.com>',
    to: toEmail,
    subject: 'Your OTP Code',
    html: `
      <h2>OTP Verification</h2>
      <p>Your verification code is <b>${otp}</b>.</p>
      <p>This code expires in ${process.env.OTP_EXPIRE_MIN} minutes.</p>
    `
  };

  return transporter.sendMail(mailOptions);
}

module.exports = { sendOTPEmail };
