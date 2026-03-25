import { Router, type Request, type Response, type NextFunction } from 'express';
import { uploadImage, uploadDocument } from '../utils/upload.js';
import { agentService } from '../services/agent.service.js';
import { documentService, type DocumentType } from '../services/document.service.js';
import { profileService } from '../services/profile.service.js';
import { stage1IndividualSchema, stage1CompanySchema } from '../validators/agent.validators.js';
import { requireStage2Token, authenticate } from '../middleware/auth.middleware.js';
import { requireRole } from '../middleware/rbac.middleware.js';
import { sendSuccess } from '../utils/api-response.js';
import { ZodError } from 'zod';
import { AppError } from '../utils/api-error.js';

const router = Router();

/**
 * Handle multipart validation errors explicitly
 */
function handleValidation(schema: any, data: any) {
  try {
    return schema.parse(data);
  } catch (error) {
    if (error instanceof ZodError) {
      throw Object.assign(new Error('Validation failed'), {
        statusCode: 400,
        issues: error.errors.map((e) => ({ field: e.path.join('.'), message: e.message })),
      });
    }
    throw error;
  }
}

// POST /api/agents/register/stage1/individual
router.post(
  '/register/stage1/individual',
  uploadImage.single('photo'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.file) throw AppError.badRequest('Photo is required');

      // Parse body (multipart sends strings, need JSON parsing for nested/complex, but here it's flat)
      const data = handleValidation(stage1IndividualSchema, req.body);

      // Create local URL for the photo
      const photoUrl = `/uploads/${req.file.filename}`;

      const agent = await agentService.registerStage1Individual(data, photoUrl);
      
      sendSuccess(res, { agentId: agent.id, status: agent.status }, 201);
    } catch (error) {
      next(error);
    }
  }
);

// POST /api/agents/register/stage1/company
router.post(
  '/register/stage1/company',
  uploadImage.single('logo'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.file) throw AppError.badRequest('Company logo is required');

      const data = handleValidation(stage1CompanySchema, req.body);
      const logoUrl = `/uploads/${req.file.filename}`;

      const agent = await agentService.registerStage1Company(data, logoUrl);
      
      sendSuccess(res, { agentId: agent.id, status: agent.status }, 201);
    } catch (error) {
      next(error);
    }
  }
);

// POST /api/agents/register/stage2
// Requires short-lived Stage 2 JWT generated upon pre-approval
router.post(
  '/register/stage2',
  requireStage2Token,
  uploadDocument.fields([
    { name: 'idProof', maxCount: 1 },
    { name: 'addressProof', maxCount: 1 },
    { name: 'certification', maxCount: 1 },
    { name: 'boardResolution', maxCount: 1 },
  ]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const payload = (req as any).stage2Payload;
      const files = req.files as { [fieldname: string]: Express.Multer.File[] };

      if (!files['idProof'] || !files['addressProof'] || !files['certification']) {
        throw AppError.badRequest('idProof, addressProof, and certification files are required');
      }

      const body = req.body;
      if (!body.latitude || !body.longitude || !body.officeAddress) {
        throw AppError.badRequest('Location coordinates and office address are required');
      }

      // Format files object for DocumentService
      const formattedFiles: any = {
        idProof: { url: `/uploads/${files['idProof'][0]!.filename}`, expiry: body.idProofExpiry ? new Date(body.idProofExpiry) : undefined },
        addressProof: { url: `/uploads/${files['addressProof'][0]!.filename}`, expiry: body.addressProofExpiry ? new Date(body.addressProofExpiry) : undefined },
        certification: { url: `/uploads/${files['certification'][0]!.filename}`, expiry: body.certificationExpiry ? new Date(body.certificationExpiry) : undefined },
      };

      if (files['boardResolution']) {
        formattedFiles.boardResolution = { 
          url: `/uploads/${files['boardResolution'][0]!.filename}`, 
          expiry: body.boardResolutionExpiry ? new Date(body.boardResolutionExpiry) : undefined 
        };
      }

      const updatedAgent = await documentService.finalizeStage2(
        payload.agentId,
        payload.userId,
        {
          latitude: body.latitude,
          longitude: body.longitude,
          officeAddress: body.officeAddress,
        },
        formattedFiles
      );

      if (!updatedAgent) throw AppError.internal('Failed to update agent during Stage 2');

      sendSuccess(res, { agentId: updatedAgent.id, status: updatedAgent.status }, 200, { message: 'Stage 2 completed successfully' });
    } catch (error) {
      next(error);
    }
  }
);

// ─── AUTHENTICATED AGENT DASHBOARD ──────────────────────────

// GET /api/agents/me (View full profile)
router.get(
  '/me',
  authenticate,
  requireRole('agent'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const profile = await profileService.getAgentProfile(req.user!.userId);
      sendSuccess(res, profile);
    } catch (error) {
      next(error);
    }
  }
);

// PATCH /api/agents/me (Update privacy settings and basic info)
router.patch(
  '/me',
  authenticate,
  requireRole('agent'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const updatedProfile = await profileService.updateProfile(req.user!.userId, req.body, req.auditContext);
      sendSuccess(res, updatedProfile, 200, { message: 'Profile updated successfully' });
    } catch (error) {
      next(error);
    }
  }
);

// POST /api/agents/me/documents (Upload replacement documents)
router.post(
  '/me/documents',
  authenticate,
  requireRole('agent'),
  uploadDocument.single('document'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.file) throw AppError.badRequest('Document file is required');
      
      const documentType = req.body.documentType as DocumentType;
      if (!['id_proof', 'address_proof', 'certification', 'board_resolution'].includes(documentType)) {
        throw AppError.badRequest('Invalid documentType');
      }

      // We need the agentId, which we get from the profile fetching
      const agent = await profileService.getAgentProfile(req.user!.userId);

      const fileUrl = `/uploads/${req.file.filename}`;
      const expiryDate = req.body.expiryDate ? new Date(req.body.expiryDate) : undefined;

      const newDoc = await documentService.appendDocument({
        agentId: agent.id,
        documentType,
        fileUrl,
        expiryDate,
      });

      sendSuccess(res, newDoc, 201, { message: 'Document uploaded for review' });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
