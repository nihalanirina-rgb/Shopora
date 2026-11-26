const nodemailer = require('nodemailer');

const sendEmail = async (to, subject, text) => {
  const { EMAIL_USER, EMAIL_PASS } = process.env;

  if (!EMAIL_USER || !EMAIL_PASS) {
    throw new Error('EMAIL_USER and EMAIL_PASS must be configured to send email');
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Shopora" <${EMAIL_USER}>`,
    to,
    subject,
    text,
  });

  console.log(`Email successfully sent to ${to}`);
};

module.exports = sendEmail;