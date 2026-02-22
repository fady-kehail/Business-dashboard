const nodemailer = require('nodemailer');

exports.sendEmail = async ({ to, subject, html }) => {
  const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const info = await transporter.sendMail({
    from: '"Nexus App" <no-reply@nexus.com>',
    to,
    subject,
    html
  });
  console.log('📧 Email sent');
  console.log('🔗 Preview URL:', nodemailer.getTestMessageUrl(info));
};
