import cors from 'cors';
import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';

import { env, isProduction } from './config/env.js';
import { API_PREFIX, HTTP_STATUS } from './shared/constants/index.js';
import {
  adminRoutes,
  appointmentsRoutes,
  authRoutes,
  favoritesRoutes,
  messagesRoutes,
  notificationsRoutes,
  propertiesRoutes,
  reviewsRoutes,
  usersRoutes,
} from './modules/index.js';
import { errorMiddleware } from './shared/middleware/error.middleware.js';
import { notFoundMiddleware } from './shared/middleware/notFound.middleware.js';
import { authenticateAccessToken } from './shared/middleware/auth.middleware.js';
import { ApiResponse } from './shared/utils/ApiResponse.js';

const app = express();
const apiBasePath = `${API_PREFIX}/${env.apiVersion}`;

app.use(helmet());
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

// try to authenticate access token and populate req.user when present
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
app.use(`${apiBasePath}/messages`, messagesRoutes);
app.use(`${apiBasePath}/notifications`, notificationsRoutes);
app.use(`${apiBasePath}/reviews`, reviewsRoutes);
app.use(`${apiBasePath}/admin`, adminRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export { apiBasePath };
export default app;
