import cookieParser from 'cookie-parser';
import cors from 'cors';
import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import httpStatus from 'http-status';
import morgan from 'morgan';

import { getLogger } from '@/app/config/logger.config';

const logger = getLogger('globalError');

const errorMiddleware = (error: any, req: Request, res: Response, _next: NextFunction) => {
  const statusCode = error.statusCode || httpStatus.INTERNAL_SERVER_ERROR;

  // log error
  logger.error(error.message, { stack: error.stack, path: req.originalUrl });

  // send response
  res.status(statusCode).json({
    success: false,
    message: error.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
  });
};

const morganLogger = morgan((tokens, req, res) => {
  return [
    new Date().toISOString().replace('T', ' ').split('.')[0], // timestamp
    `[${tokens.method(req, res) || 'METHOD'}]`,
    `[http]:`,
    tokens.url(req, res) || 'URL',
    `status:${tokens.status(req, res) || 0}`,
    `- ${tokens['response-time'](req, res) || 0} ms`,
  ].join(' ');
});

const Gcors = cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'],
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  preflightContinue: false,
  optionsSuccessStatus: 204,
  credentials: true,
});

const Ghelmet = helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
});

const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});

const CookieParser = () => cookieParser(process.env.COOKIE_SECRET || 'some-secret');

const globalMiddleWare = {
  CookieParser,
  globalCors: Gcors,
  globalHelmet: Ghelmet,
  globalErrorMiddleware: errorMiddleware,
  morganLogger,
  rateLimiter,
};
export default globalMiddleWare;
