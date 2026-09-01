import { NextFunction, Request, Response } from 'express';
import { ApiError } from '@utils/ApiError';
import { ApiResponse } from '@utils/ApiResponse';
import { logger } from '@config/logger.config';

/**
 * 404 handler - must be registered after all routes.
 */
export const notFoundHandler = (req: Request, _res: Response, next: NextFunction): void => {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
};

/**
 * Centralized error handler - must be registered last, after all other
 * app.use()/routes calls. Any error passed to next(err) ends up here.
 */
export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void => {
  const isApiError = err instanceof ApiError;
  const statusCode = isApiError ? err.statusCode : 500;
  const message = isApiError ? err.message : 'Internal Server Error';

  if (!isApiError || !err.isOperational) {
    logger.error(err.message, { stack: err.stack });
  }

  res.status(statusCode).json(new ApiResponse(message, undefined, false));
};
