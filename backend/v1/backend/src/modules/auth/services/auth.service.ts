import { inject, injectable } from 'tsyringe';
import { TOKENS } from '@container/tokens';
import { IAuthRepository } from '../interfaces/auth-repository.interface';
import { IAuthService } from '../interfaces/auth-service.interface';
import { AuthTokensDto, AuthUserDto, LoginDto, RegisterDto } from '../dto/auth.dto';
import _, { has } from 'lodash'
import { hashPassword } from '@utils/hasing';

/**
 * All auth business logic (hashing, token generation, validation rules)
 * belongs here. Depends only on IAuthRepository - never touches Prisma directly.
 */
@injectable()
export class AuthService implements IAuthService {
  constructor(@inject(TOKENS.AuthRepository) private readonly authRepository: IAuthRepository) {}

  async register(data: RegisterDto): Promise<any> {
    // TODO: check existing user, hash password, create user, issue tokens
    const user = await this.authRepository.findUserByEmail(
    data.email
    )
    if(!user)
    {
      throw new Error("user not")
    }
    const {hash , salt} =  hashPassword(data.password)
    const register = await this.authRepository.createUser({
      password : hash,
     salt,
      ...data
    })
    return {
      user : _.omit(register,['password'])   
    }


  }

  async login(data: LoginDto): Promise<{ user: AuthUserDto; tokens: AuthTokensDto }> {
    // TODO: find user, compare password, issue tokens
    throw new Error('Not implemented');
  }

  async refreshToken(token: string): Promise<AuthTokensDto> {
    // TODO: verify refresh token, rotate and issue new tokens
    throw new Error('Not implemented');
  }

  async logout(token: string): Promise<void> {
    // TODO: invalidate/delete refresh token
    throw new Error('Not implemented');
  }
}
