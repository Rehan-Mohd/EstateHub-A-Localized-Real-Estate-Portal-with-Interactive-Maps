import path from 'path';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';

import { env, isProduction } from './config/env.js';
import { API_PREFIX, HTTP_STATUS } from './shared/constants/index.js';
import {
  appointmentsRoutes,
  authRoutes,
  favoritesRoutes,
  propertiesRoutes,
  usersRoutes,
} from './modules/index.js';
import { errorMiddleware } from './shared/middleware/error.middleware.js';
import { notFoundMiddleware } from './shared/middleware/notFound.middleware.js';
import { authenticateAccessToken } from './shared/middleware/auth.middleware.js';
import { ApiResponse } from './shared/utils/ApiResponse.js';

const app = express();
const apiBasePath = `${API_PREFIX}/${env.apiVersion}`;

app.use(
  helmet({
    crossOriginResourcePolicy: false, // allow images served from backend to be loaded in client
  })
);
app.use(
  cors({
    origin: env.corsOrigins,
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(morgan(isProduction ? 'combined' : 'dev'));

// Serve uploaded images statically
app.use('/uploads', express.static(path.join(process.cwd(), 'public/uploads')));

// Authenticate request token headers
app.use(authenticateAccessToken);

app.get(`${apiBasePath}/health`, (_req, res) => {
  const response = new ApiResponse(HTTP_STATUS.OK, 'EstateHub API is healthy.', {
    service: 'estatehub-api',
    version: env.apiVersion,
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
  });

  return res.status(response.statusCode).json(response);
});

app.use(`${apiBasePath}/auth`, authRoutes);
app.use(`${apiBasePath}/users`, usersRoutes);
app.use(`${apiBasePath}/properties`, propertiesRoutes);
app.use(`${apiBasePath}/appointments`, appointmentsRoutes);
app.use(`${apiBasePath}/favorites`, favoritesRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export { apiBasePath };
export default app;
