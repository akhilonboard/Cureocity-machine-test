import { createLogger, format, transports } from 'winston';

import config from '@/app/config/env.config';

const { combine, timestamp, printf, colorize, errors } = format;

// Custom log format
const logFormat = printf(({ level, message, timestamp, stack, label }) => {
  return `${timestamp} [${level}] [${label || 'app'}]: ${stack || message}`;
});

const baseLogger = createLogger({
  level: config.NODE_ENV === 'development' ? 'debug' : 'info',
  format: combine(timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), errors({ stack: true }), logFormat),
  transports: [
    new transports.Console({
      format: combine(colorize(), logFormat),
    }),
  ],
});

export const getLogger = (moduleName: string) => baseLogger.child({ label: moduleName });
