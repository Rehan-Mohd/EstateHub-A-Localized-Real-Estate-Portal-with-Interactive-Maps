import mongoose from 'mongoose';

import { env, isProduction } from './env.js';
import { logger } from '../shared/utils/logger.js';

export const connectDB = async () => {
  try {
    if (!env.mongoUri) {
      throw new Error('MONGO_URI is not configured.');
    }
    const connection = await mongoose.connect(env.mongoUri);
    logger.info(`MongoDB connected: ${connection.connection.host}`);
    return connection;
  } catch (error) {
    if (isProduction) {
      throw error;
    }

    logger.warn(`Failed to connect to local MongoDB (${error.message}). Attempting in-memory fallback...`);
    try {
      const { MongoMemoryServer } = await import('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      const mongoUri = mongoServer.getUri();

      const connection = await mongoose.connect(mongoUri);
      logger.info(`In-Memory MongoDB connected: ${connection.connection.host}`);
      return connection;
    } catch (memError) {
      logger.error(`Failed to start In-Memory MongoDB: ${memError.message}`);
      throw memError;
    }
  }
};
