import { Request, Response } from 'express';
import { inject, injectable } from 'tsyringe';
import { TOKENS } from '@container/tokens';
import { ApiResponse } from '@utils/ApiResponse';
import { IAuthService } from '../interfaces/auth-service.interface';
import { LoginDto, RefreshTokenDto, RegisterDto } from '../dto/auth.dto';

/**
 * HTTP layer only - parses the request, calls the service, shapes the response.
 * No business logic and no direct database access here.
 */
@injectable()
export class AuthController {
  constructor(@inject(TOKENS.AuthService) private readonly authService: IAuthService) {}

  register = async (req: Request, res: Response): Promise<void> => {
    const dto = req.body as RegisterDto;
    const result = await this.authService.register(dto);
    res.status(201).json(new ApiResponse('User registered successfully', result));
  };

  login = async (req: Request, res: Response): Promise<void> => {
    const dto = req.body as LoginDto;
    const result = await this.authService.login(dto);
    res.status(200).json(new ApiResponse('Login successful', result));
  };

  refreshToken = async (req: Request, res: Response): Promise<void> => {
    const dto = req.body as RefreshTokenDto;
    const tokens = await this.authService.refreshToken(dto.refreshToken);
    res.status(200).json(new ApiResponse('Token refreshed successfully', tokens));
  };

  logout = async (req: Request, res: Response): Promise<void> => {
    const dto = req.body as RefreshTokenDto;
    await this.authService.logout(dto.refreshToken);
    res.status(200).json(new ApiResponse('Logout successful'));
  };
}
