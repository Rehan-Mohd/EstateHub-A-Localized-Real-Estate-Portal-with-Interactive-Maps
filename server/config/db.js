import mongoose from 'mongoose';

import { env, isProduction } from './env.js';
import { logger } from '../shared/utils/logger.js';

export const connectDB = async () => {
  if (!env.mongoUri) {
    const message = 'MONGO_URI is not configured. Skipping MongoDB connection.';

    if (isProduction) {
      throw new Error(message);
    }

    logger.warn(message);
    return null;
  }

  const connection = await mongoose.connect(env.mongoUri);
  logger.info(`MongoDB connected: ${connection.connection.host}`);
  return connection;
};
