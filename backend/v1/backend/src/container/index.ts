import 'reflect-metadata';
import { container } from 'tsyringe';
import { prisma } from '@config/database.config';
import { TOKENS } from './tokens';

import { AuthRepository } from '@modules/auth/repositories/auth.repository';
import { IAuthRepository } from '@modules/auth/interfaces/auth-repository.interface';
import { AuthService } from '@modules/auth/services/auth.service';
import { IAuthService } from '@modules/auth/interfaces/auth-service.interface';

/**
 * Registers every dependency the application needs.
 * Call `registerDependencies()` once, before the app starts handling requests.
 *
 * Adding a new module: register its repository (interface -> implementation)
 * and its service (interface -> implementation) here, the same way auth is wired.
 */
export function registerDependencies(): void {
  // Shared / infrastructure
  container.registerInstance(TOKENS.PrismaClient, prisma);

  // Auth module
  container.register<IAuthRepository>(TOKENS.AuthRepository, { useClass: AuthRepository });
  container.register<IAuthService>(TOKENS.AuthService, { useClass: AuthService });
}

export { container };
