import { Router } from 'express';
import { container } from '@container/index';
import { asyncHandler } from '@utils/asyncHandler';
import { validate } from '@middlewares/validate.middleware';
import { authGuard } from '@middlewares/auth.middleware';
import { AuthController } from '../controllers/auth.controller';
import { LoginSchema, RefreshTokenSchema, RegisterSchema } from '../dto/auth.dto';

const router = Router();

// Controller is resolved from the DI container instead of `new AuthController()`,
// so its dependencies (service -> repository -> prisma) are injected automatically.
const authController = container.resolve(AuthController);

router.post('/register', validate(RegisterSchema), asyncHandler(authController.register));
router.post('/login', validate(LoginSchema), asyncHandler(authController.login));
router.post('/refresh-token', validate(RefreshTokenSchema), asyncHandler(authController.refreshToken));
router.post('/logout', authGuard, validate(RefreshTokenSchema), asyncHandler(authController.logout));

export default router;
