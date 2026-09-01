import { NextFunction, Request, Response } from 'express';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

/**
 * Verifies the access token on protected routes and attaches `req.user`.
 * Structure only - token verification logic to be implemented.
 */
export const authGuard = (_req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
  // TODO: extract token from Authorization header / cookies
  // TODO: verify token, attach decoded payload to req.user
  // TODO: call next(ApiError.unauthorized()) when invalid/missing
  next();
};
