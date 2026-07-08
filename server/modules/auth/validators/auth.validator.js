import { body } from 'express-validator';

export const registerValidators = [
	body('firstName').isString().notEmpty().withMessage('First name is required.'),
	body('lastName').isString().notEmpty().withMessage('Last name is required.'),
	body('email').isEmail().withMessage('Valid email is required.'),
	body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters.'),
];

export const loginValidators = [
	body('email').isEmail().withMessage('Valid email is required.'),
	body('password').notEmpty().withMessage('Password is required.'),
];

export const changePasswordValidators = [
	body('currentPassword').notEmpty().withMessage('Current password is required.'),
	body('newPassword').isLength({ min: 8 }).withMessage('New password must be at least 8 characters.'),
];

export const profileValidators = [
	body('firstName').optional().isString(),
	body('lastName').optional().isString(),
	body('phone').optional().isString(),
];

export const forgotPasswordValidators = [
	body('email').isEmail().withMessage('Valid email is required.'),
];

export const resetPasswordValidators = [
	body('token').notEmpty().withMessage('Token is required.'),
	body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters.'),
];

