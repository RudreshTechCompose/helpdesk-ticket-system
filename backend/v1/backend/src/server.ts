import 'reflect-metadata';
import { createApp } from './app';
import { env } from '@config/env.config';
import { connectDatabase, disconnectDatabase } from '@config/database.config';
import { logger } from '@config/logger.config';
import { registerDependencies } from '@container/index';

async function bootstrap(): Promise<void> {
  registerDependencies();
  await connectDatabase();

  const app = createApp();

  const server = app.listen(env.PORT, () => {
    logger.info(`Server running on port ${env.PORT} [${env.NODE_ENV}]`);
  });

  const shutdown = async (signal: string): Promise<void> => {
    logger.info(`${signal} received. Shutting down gracefully...`);
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}

bootstrap().catch((err) => {
  logger.error('Failed to start server', { error: err });
  process.exit(1);
});
