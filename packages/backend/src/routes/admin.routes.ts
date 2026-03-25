import { Router, type Request, type Response, type NextFunction } from 'express';
import { adminService } from '../services/admin.service.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { requireRole, requirePermission } from '../middleware/rbac.middleware.js';
import { sendSuccess } from '../utils/api-response.js';

const router = Router();

// Secure all admin routes
router.use(authenticate);
router.use(requireRole('admin', 'employee'));

// POST /api/admin/agents/:id/pre-approve
router.post(
  '/agents/:id/pre-approve',
  requirePermission('canApproveAgents'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      if (typeof id !== 'string') throw new Error('Invalid ID');
      const result = await adminService.preApproveAgent(id, req.user!.userId, req.auditContext);
      sendSuccess(res, result, 200, { message: 'Agent pre-approved successfully' });
    } catch (error) {
      next(error);
    }
  }
);

// POST /api/admin/agents/:id/reject
router.post(
  '/agents/:id/reject',
  requirePermission('canApproveAgents'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      if (typeof id !== 'string') throw new Error('Invalid ID');
      const result = await adminService.rejectAgent(id, req.user!.userId, req.auditContext);
      if (!result) throw new Error('Agent not found');
      sendSuccess(res, { agentId: result.id, status: result.status }, 200, { message: 'Agent rejected successfully' });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
