const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const prisma = require('../lib/prisma');
const { sendEmail } = require('../services/email.service');

/* ================= REGISTER ================= */
exports.register = async (req, res) => {
  try {
    const { email, name, password } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const emailToken = crypto.randomBytes(32).toString('hex');

    await prisma.user.create({
      data: { email, name, password: hashedPassword, emailVerifyToken: emailToken }
    });

    console.log('📨 Trying to send verification email...');
    await sendEmail({
      to: email,
      subject: 'Verify your email',
      html: `
        <p>Click to verify your email:</p>
        <a href="${process.env.API_URL || 'http://localhost:5000'}/api/v1/auth/verify-email/${emailToken}">
          Verify Email
        </a>
      `
    });

    res.status(201).json({ message: 'Registered successfully. Please verify your email.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

/* ================= VERIFY EMAIL ================= */
exports.verifyEmail = async (req, res) => {
  try {
    const user = await prisma.user.findFirst({
      where: { emailVerifyToken: req.params.token }
    });

    if (!user) {
      return res.status(400).json({ message: 'Invalid token' });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { emailVerified: true, status: 'active', emailVerifyToken: null }
    });

    res.json({ message: 'Email verified successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

/* ================= LOGIN ================= */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    if (!user.emailVerified) {
      return res.status(401).json({ message: 'Verify your email first' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, isDemo: user.isDemo },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

/* ================= FORGOT PASSWORD ================= */
exports.forgotPassword = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { email: req.body.email } });

    // Always respond the same to avoid email enumeration
    if (!user) return res.json({ message: 'If that email exists, a reset link has been sent.' });

    const token = crypto.randomBytes(32).toString('hex');

    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetPasswordToken: token,
        resetPasswordExpires: new Date(Date.now() + 10 * 60 * 1000)
      }
    });

    await sendEmail({
      to: user.email,
      subject: 'Reset your password',
      html: `
        <a href="${process.env.CLIENT_URL || 'http://localhost:3000'}/reset-password?token=${token}">
          Reset Password
        </a>
      `
    });

    res.json({ message: 'If that email exists, a reset link has been sent.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

/* ================= RESET PASSWORD ================= */
exports.resetPassword = async (req, res) => {
  try {
    const user = await prisma.user.findFirst({
      where: {
        resetPasswordToken: req.params.token,
        resetPasswordExpires: { gt: new Date() }
      }
    });

    if (!user) {
      return res.status(400).json({ message: 'Token invalid or expired' });
    }

    const hashed = await bcrypt.hash(req.body.password, 12);

    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashed, resetPasswordToken: null, resetPasswordExpires: null }
    });

    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
