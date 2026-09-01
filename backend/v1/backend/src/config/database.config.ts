import { PrismaClient } from '@prisma/client';
import { env } from './env.config';

/**
 * Single shared PrismaClient instance (single database, no multi-tenancy).
 * Injected into repositories via the DI container instead of being
 * imported directly, so repositories stay unit-testable.
 */
export const prisma = new PrismaClient({
  log: env.NODE_ENV === 'development' ? ['query', 'warn', 'error'] : ['warn', 'error'],
});

export const connectDatabase = async (): Promise<void> => {
  await prisma.$connect();
};

export const disconnectDatabase = async (): Promise<void> => {
  await prisma.$disconnect();
};
