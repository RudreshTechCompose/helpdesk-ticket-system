/**
 * Central registry of DI tokens.
 * Using string tokens (instead of concrete classes) keeps controllers/services
 * decoupled from concrete implementations - only interfaces are referenced.
 */
export const TOKENS = {
  // Auth module
  AuthRepository: 'AuthRepository',
  AuthService: 'AuthService',

  // Shared
  PrismaClient: 'PrismaClient',
} as const;
