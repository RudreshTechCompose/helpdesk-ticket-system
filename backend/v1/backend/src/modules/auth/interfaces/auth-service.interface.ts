import { AuthTokensDto, AuthUserDto, LoginDto, RegisterDto } from '../dto/auth.dto';

/**
 * Contract for the auth module's business logic.
 * Controllers depend on this interface, resolved via the DI container.
 */
export interface IAuthService {
  register(data: RegisterDto): Promise<{ user: AuthUserDto; tokens: AuthTokensDto }>;
  login(data: LoginDto): Promise<{ user: AuthUserDto; tokens: AuthTokensDto }>;
  refreshToken(token: string): Promise<AuthTokensDto>;
  logout(token: string): Promise<void>;
}
