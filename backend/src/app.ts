import cookieParser from 'cookie-parser';
import express from 'express';

import { globalRoutes } from '@/app/routes/route';
import { routes } from '@/modules/';

import globalMiddleWare from './app/middleware/global.middleware';

export function createApp() {
  const app = express();

  //middlewares
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(globalMiddleWare.globalCors);
  app.use(globalMiddleWare.morganLogger);
  app.use(globalMiddleWare.globalHelmet);
  app.use(globalMiddleWare.rateLimiter);
  app.use(cookieParser());

  //routes
  app.use('/api/v1', routes);

  //global routes &  error handler
  app.use('/', globalRoutes);
  app.use(globalMiddleWare.globalErrorMiddleware);
  return app;
}
