import rateLimit from 'express-rate-limit';

export const createRateLimiter = ({ windowMs = 15 * 60 * 1000, max = 100 } = {}) =>
  rateLimit({ windowMs, max, standardHeaders: true, legacyHeaders: false });

export const authRateLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 20 });
