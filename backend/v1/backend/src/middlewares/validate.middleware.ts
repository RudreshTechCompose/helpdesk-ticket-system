import { NextFunction, Request, Response } from 'express';
import { ZodType } from 'zod';
import { ApiError } from '@utils/ApiError';

/**
 * Generic body-validation middleware factory.
 * Usage: router.post('/route', validate(someZodSchema), controller.method)
 */
export const validate = (schema: ZodType) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      next(ApiError.badRequest('Validation failed'));
      return;
    }

    req.body = result.data;
    next();
  };
};
