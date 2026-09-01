import { inject, injectable } from 'tsyringe';
import { PrismaClient, User } from '@prisma/client';
import { TOKENS } from '@container/tokens';
import { IAuthRepository } from '../interfaces/auth-repository.interface';

/**
 * All direct database access for the auth module lives here.
 * No business logic - only persistence operations.
 */
@injectable()
export class AuthRepository implements IAuthRepository {
  constructor(@inject(TOKENS.PrismaClient) private readonly prisma: PrismaClient) {}

  async findUserByEmail(email: string): Promise<User | null> {
   return await this.prisma.findUnique({
    where:{
      email : email
    }
   })
  }

  async findUserById(id: string): Promise<User | null> {
    // TODO: return this.prisma.user.findUnique({ where: { id } });
    throw new Error('Not implemented');
  }

  async createUser(data: { email: string; password: string; name?: string }): Promise<User> {
    // TODO: return this.prisma.user.create({ data });
    return await this.prisma.create({
      data: data
    })
  }

  async storeRefreshToken(userId: string, token: string, expiresAt: Date): Promise<void> {
    // TODO: await this.prisma.refreshToken.create({ data: { userId, token, expiresAt } });
    throw new Error('Not implemented');
  }

  async findRefreshToken(token: string): Promise<{ userId: string; expiresAt: Date } | null> {
    // TODO: return this.prisma.refreshToken.findUnique({ where: { token } });
    throw new Error('Not implemented');
  }

  async deleteRefreshToken(token: string): Promise<void> {
    // TODO: await this.prisma.refreshToken.delete({ where: { token } });
    throw new Error('Not implemented');
  }
}
