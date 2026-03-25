import { Router } from 'express';
import healthRoutes from './health.routes.js';
import authRoutes from './auth.routes.js';
import { authLimiter } from '../middleware/rate-limiter.js';

const router = Router();

// Mount routes
router.use('/health', healthRoutes);
router.use('/auth', authLimiter, authRoutes);

export default router;
