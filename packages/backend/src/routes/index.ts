import { Router } from 'express';
import healthRoutes from './health.routes.js';
import authRoutes from './auth.routes.js';
import agentRoutes from './agent.routes.js';
import adminRoutes from './admin.routes.js';
import { authLimiter } from '../middleware/rate-limiter.js';

const router = Router();

// Mount routes
router.use('/health', healthRoutes);
router.use('/auth', authLimiter, authRoutes);
router.use('/agents', agentRoutes);
router.use('/admin', adminRoutes);

export default router;
