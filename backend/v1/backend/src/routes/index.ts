import { Router } from 'express';
import authRoutes from '@modules/auth/routes/auth.routes';

const router = Router();

router.use('/auth', authRoutes);

// New modules get mounted here, e.g.:
// router.use('/users', userRoutes);

export default router;
