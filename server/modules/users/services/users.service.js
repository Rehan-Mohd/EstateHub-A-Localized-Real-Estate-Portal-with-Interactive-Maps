import User from '../models/user.model.js';
import { ApiError } from '../../../shared/utils/ApiError.js';
import { HTTP_STATUS } from '../../../shared/constants/index.js';

export const usersService = {
	async create(data) {
		const exists = await User.findOne({ email: data.email });
		if (exists) throw new ApiError(HTTP_STATUS.CONFLICT, 'Email already exists.');
		const user = await User.create(data);
		return user;
	},

	async findById(id) {
		return User.findById(id).select('-password');
	},

	async findByEmail(email) {
		return User.findOne({ email });
	},

	async updateById(id, updates) {
		const forbidden = ['password', 'role', 'emailVerified', 'isActive', 'lastLogin', 'passwordChangedAt'];
		forbidden.forEach((f) => delete updates[f]);
		return User.findByIdAndUpdate(id, updates, { new: true }).select('-password');
	},

	async changePassword(userId, currentPassword, newPassword) {
		const user = await User.findById(userId).select('+password');
		if (!user) throw new ApiError(HTTP_STATUS.NOT_FOUND, 'User not found.');
		const valid = await user.comparePassword(currentPassword);
		if (!valid) throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Current password is incorrect.');
		user.password = newPassword;
		await user.save();
		return true;
	},
};
