import { connectDatabase } from '@/app/config/database.config';
import { getLogger } from '@/app/config/logger.config';
import { connectRedis } from '@/app/config/redis.config';

import { createApp } from './app';

const logger = getLogger('bootstrap');
async function bootstrap() {
  try {
    const app = createApp();
    await connectDatabase();
    await connectRedis();

    app.listen(process.env['PORT'] || 3000, () => {
      logger.info(`Server is running on port ${process.env['PORT'] || 3000}`);
    });
  } catch (error) {
    logger.error('Error bootstrapping application:', error);
  }
}
bootstrap();
