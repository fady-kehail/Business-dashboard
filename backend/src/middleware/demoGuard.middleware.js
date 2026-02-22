/**
 * demoGuard – blocks all mutating HTTP methods for demo accounts.
 * Must be placed AFTER the `protect` middleware so req.user is populated.
 */

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

exports.demoGuard = (req, res, next) => {
  if (req.user?.isDemo && !SAFE_METHODS.has(req.method)) {
    return res.status(403).json({ message: 'Demo account is read-only' });
  }
  next();
};
