import { Router } from 'express';
import { register, login, me, refresh, logout, changePassword, updateProfile } from '../controllers/auth.controller.js';
import { forgotPasswordValidators, resetPasswordValidators } from '../validators/auth.validator.js';
import { forgotPassword, resetPassword } from '../controllers/password.controller.js';
import { sendVerification, verifyEmail } from '../controllers/verification.controller.js';
import { requireAuth } from '../../../shared/middleware/auth.middleware.js';
import { expressValidate } from '../../../shared/middleware/expressValidate.middleware.js';
import { registerValidators, loginValidators, changePasswordValidators, profileValidators } from '../validators/auth.validator.js';
import { authRateLimiter } from '../../../shared/middleware/rateLimit.middleware.js';

const router = Router();


router.post('/register', authRateLimiter, registerValidators, expressValidate, register);
router.post('/login', authRateLimiter, loginValidators, expressValidate, login);
router.post('/refresh', refresh);
router.post('/logout', logout);
router.post('/forgot-password', authRateLimiter, forgotPasswordValidators, expressValidate, forgotPassword);
router.post('/reset-password', authRateLimiter, resetPasswordValidators, expressValidate, resetPassword);
router.post('/send-verification', requireAuth, sendVerification);
router.get('/verify-email', verifyEmail);
router.get('/me', requireAuth, me);
router.patch('/change-password', requireAuth, changePasswordValidators, expressValidate, changePassword);
router.patch('/profile', requireAuth, profileValidators, expressValidate, updateProfile);

export default router;
