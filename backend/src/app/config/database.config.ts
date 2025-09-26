import mongoose from 'mongoose';

import config from './env.config';
import { getLogger } from './logger.config';
const logger = getLogger('db');

export const connectDatabase = async (): Promise<void> => {
  try {
    const options = {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      bufferCommands: false,
    };

    // Attach listeners BEFORE connect()
    mongoose.connection.on('connected', () => {
      if (process.env['NODE_ENV'] === 'development') {
        logger.info(`MongoDB connected successfully (${config.MONGO_URI})`);
      } else {
        logger.info('MongoDB connected successfully');
      }
    });

    mongoose.connection.on('error', (error) => {
      logger.error('MongoDB connection error:', error);
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('MongoDB disconnected');
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      try {
        await mongoose.connection.close(true);
        logger.info('MongoDB connection closed through app termination');
        process.exit(0);
      } catch (error) {
        logger.error('Error during MongoDB disconnection:', error);
        process.exit(1);
      }
    });

    // Now connect
    await mongoose.connect(config.MONGO_URI, options);
  } catch (error) {
    logger.error('Failed to connect to MongoDB:', error);
    throw error;
  }
};
