import { User } from '@prisma/client';

/**
 * Contract for all persistence operations the auth module needs.
 * The service depends on this interface, not on Prisma directly -
 * keeps the database swappable and the service unit-testable.
 */
export interface IAuthRepository {
  findUserByEmail(email: string): Promise<User | null>;
  findUserById(id: string): Promise<User | null>;
  createUser(data: { email: string; password: string; name?: string , salt : string }): Promise<User>;

  storeRefreshToken(userId: string, token: string, expiresAt: Date): Promise<void>;
  findRefreshToken(token: string): Promise<{ userId: string; expiresAt: Date } | null>;
  deleteRefreshToken(token: string): Promise<void>;
}
