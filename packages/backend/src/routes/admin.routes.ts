import { Router, type Request, type Response, type NextFunction } from 'express';
import { adminService } from '../services/admin.service.js';
import { employeeService } from '../services/employee.service.js';
import { moderationService } from '../services/moderation.service.js';
import { cmsService } from '../services/cms.service.js';
import { coinService } from '../services/coin.service.js';
import { exportService } from '../services/export.service.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { requirePermission, requireRole } from '../middleware/rbac.middleware.js';
import { sendSuccess } from '../utils/api-response.js';

const router = Router();

// Secure all admin routes
router.use(authenticate);
router.use(requireRole('admin', 'employee'));

// ─── AGENT LIFECYCLE ───────────────────────────────────────────────────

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

// POST /api/admin/agents/:id/approve (Final Approval)
router.post(
  '/agents/:id/approve',
  requirePermission('canApproveAgents'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      if (typeof id !== 'string') throw new Error('Invalid ID');
      const result = await adminService.finalApproveAgent(id, req.user!.userId, req.auditContext);
      if (!result) throw new Error('Agent not found or update failed');
      sendSuccess(res, { agentId: result.id, status: result.status }, 200, { message: 'Agent final approved successfully' });
    } catch (error) {
      next(error);
    }
  }
);

// POST /api/admin/agents/:id/ban
router.post(
  '/agents/:id/ban',
  requirePermission('canApproveAgents'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      if (typeof id !== 'string') throw new Error('Invalid ID');
      const { reason } = req.body;
      if (!reason) throw new Error('Ban reason is required');
      const result = await adminService.banAgent(id, req.user!.userId, reason, req.auditContext);
      if (!result) throw new Error('Agent not found or update failed');
      sendSuccess(res, { agentId: result.id, status: result.status }, 200, { message: 'Agent banned successfully' });
    } catch (error) {
      next(error);
    }
  }
);

// ─── MODERATION QUEUES ─────────────────────────────────────────────────

// GET /api/admin/moderation/documents
router.get(
  '/moderation/documents',
  requirePermission('canVerifyDocuments'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      const result = await moderationService.getPendingDocuments(limit, offset);
      sendSuccess(res, result);
    } catch (error) {
      next(error);
    }
  }
);

// POST /api/admin/moderation/documents/:id/action
router.post(
  '/moderation/documents/:id/action',
  requirePermission('canVerifyDocuments'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      if (typeof id !== 'string') throw new Error('Invalid ID');
      const { action, reason } = req.body;
      if (action !== 'approve' && action !== 'reject') throw new Error('Action must be approve or reject');
      
      const result = await moderationService.moderateDocument(id, action, req.user!.userId, reason, req.auditContext);
      sendSuccess(res, result, 200, { message: `Document ${action}d successfully` });
    } catch (error) {
      next(error);
    }
  }
);

// GET /api/admin/moderation/images
router.get(
  '/moderation/images',
  requirePermission('canModerateImages'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      const result = await moderationService.getPendingImages(limit, offset);
      sendSuccess(res, result);
    } catch (error) {
      next(error);
    }
  }
);

// POST /api/admin/moderation/images/:id/action
router.post(
  '/moderation/images/:id/action',
  requirePermission('canModerateImages'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      if (typeof id !== 'string') throw new Error('Invalid ID');
      const { action, reason } = req.body;
      if (!['approve', 'reject', 'ban'].includes(action)) throw new Error('Invalid action');
      
      const result = await moderationService.moderateImage(id, action as any, req.user!.userId, reason, req.auditContext);
      sendSuccess(res, result, 200, { message: `Image ${action}d successfully` });
    } catch (error) {
      next(error);
    }
  }
);

// ─── CMS MANAGEMENT (SUPER ADMIN ONLY) ───────────────────────────────

router.get(
  '/cms/pages',
  requireRole('admin'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const includeUnpublished = req.query.includeUnpublished === 'true';
      const result = await cmsService.getPages(includeUnpublished);
      sendSuccess(res, result);
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  '/cms/pages',
  requireRole('admin'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { title, slug, content, isPublished, sortOrder } = req.body;
      if (!title || !slug) throw new Error('Title and slug are required');
      const result = await cmsService.createPage(
        { title, slug, content, isPublished, sortOrder }, 
        req.user!.userId, 
        req.auditContext
      );
      sendSuccess(res, result, 201, { message: 'Page created successfully' });
    } catch (error) {
      next(error);
    }
  }
);

router.put(
  '/cms/pages/:id',
  requireRole('admin'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      if (typeof id !== 'string') throw new Error('Invalid ID');
      const result = await cmsService.updatePage(id, req.body, req.user!.userId, req.auditContext);
      sendSuccess(res, result, 200, { message: 'Page updated successfully' });
    } catch (error) {
      next(error);
    }
  }
);

router.delete(
  '/cms/pages/:id',
  requireRole('admin'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      if (typeof id !== 'string') throw new Error('Invalid ID');
      await cmsService.deletePage(id, req.user!.userId, req.auditContext);
      sendSuccess(res, null, 200, { message: 'Page deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
);

// ─── COIN NETWORKS (SUPER ADMIN ONLY) ────────────────────────────────

router.get(
  '/coins',
  requireRole('admin'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const includeInactive = req.query.includeInactive === 'true';
      const result = await coinService.getNetworks(includeInactive);
      sendSuccess(res, result);
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  '/coins',
  requireRole('admin'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, symbol, rpcUrl, contractAddress, pricingValue, pricingCurrency, isActive } = req.body;
      if (!name || !symbol || !rpcUrl) throw new Error('Name, symbol, and rpcUrl are required');
      const result = await coinService.createNetwork(
        { name, symbol, rpcUrl, contractAddress, pricingValue, pricingCurrency, isActive }, 
        req.user!.userId, 
        req.auditContext
      );
      sendSuccess(res, result, 201, { message: 'Coin network created successfully' });
    } catch (error) {
      next(error);
    }
  }
);

router.put(
  '/coins/:id',
  requireRole('admin'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      if (typeof id !== 'string') throw new Error('Invalid ID');
      const result = await coinService.updateNetwork(id, req.body, req.user!.userId, req.auditContext);
      sendSuccess(res, result, 200, { message: 'Coin network updated successfully' });
    } catch (error) {
      next(error);
    }
  }
);

// ─── DATA EXPORT & BULK VISIBILITY (SUPER ADMIN ONLY) ────────────────

router.get(
  '/export/agents',
  requireRole('admin'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const csv = await exportService.exportAgentsCsv(req.user!.userId, req.auditContext);
      
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="agents_export.csv"');
      res.status(200).send(csv);
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  '/visibility/bulk',
  requireRole('admin'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { country, state, action } = req.body;
      if (!country || !state || !action) throw new Error('Country, state, and action are required');
      if (action !== 'pause' && action !== 'unpause') throw new Error('Action must be pause or unpause');
      
      const result = await adminService.bulkUpdateAgentVisibility(country, state, action, req.user!.userId, req.auditContext);
      sendSuccess(res, result, 200, { message: 'Bulk visibility updated successfully' });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
