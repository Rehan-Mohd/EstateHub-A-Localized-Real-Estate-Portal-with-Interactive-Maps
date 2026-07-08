import app from './app.js';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';
import { logger } from './shared/utils/logger.js';

const startServer = async () => {
  try {
    await connectDB();

    app.listen(env.port, () => {
      logger.info(`EstateHub API running on port ${env.port}`);
      logger.info(`API base path: /api/${env.apiVersion}`);
    });
  } catch (error) {
    logger.error(error.stack || error.message);
    process.exit(1);
  }
};

startServer();
