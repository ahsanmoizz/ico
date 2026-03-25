import { eq, desc } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { documents, agentImages } from '../db/schema/index.js';
import { AppError } from '../utils/api-error.js';
import { logAudit } from '../utils/audit.js';
import { getLogger } from '../utils/logger.js';

const log = getLogger('moderation-service');

export class ModerationService {
  /**
   * Fetch all pending documents awaiting review.
   */
  async getPendingDocuments(limit = 50, offset = 0) {
    const docs = await db.query.documents.findMany({
      where: eq(documents.status, 'pending'),
      orderBy: [desc(documents.createdAt)],
      limit,
      offset,
      // In a real scenario we might join agent data here for context
    });
    return docs;
  }

  /**
   * Moderate a document (Approve or Reject)
   */
  async moderateDocument(docId: string, action: 'approve' | 'reject', adminId: string, reason?: string, auditContext?: any) {
    return await db.transaction(async (tx) => {
      const doc = await tx.query.documents.findFirst({
        where: eq(documents.id, docId),
      });

      if (!doc) throw AppError.notFound('Document not found');
      if (doc.status !== 'pending') throw AppError.badRequest(`Document is already ${doc.status}`);

      const newStatus = action === 'approve' ? 'approved' : 'rejected';

      const [updatedDoc] = await tx
        .update(documents)
        .set({ status: newStatus } as any)
        .where(eq(documents.id, docId))
        .returning();

      logAudit({
        userId: adminId,
        action: `DOCUMENT_${newStatus.toUpperCase()}`,
        entityType: 'document',
        entityId: docId,
        oldValue: { status: doc.status },
        newValue: { status: newStatus, reason },
        ipAddress: auditContext?.ipAddress,
        userAgent: auditContext?.userAgent,
      });

      log.info('Document moderated', { docId, action, adminId });
      return updatedDoc;
    });
  }

  /**
   * Fetch all pending agent photos/logos awaiting review.
   */
  async getPendingImages(limit = 50, offset = 0) {
    const images = await db.query.agentImages.findMany({
      where: eq(agentImages.status, 'pending'),
      orderBy: [desc(agentImages.createdAt)],
      limit,
      offset,
    });
    return images;
  }

  /**
   * Moderate an image (Approve, Reject, or Ban)
   */
  async moderateImage(imageId: string, action: 'approve' | 'reject' | 'ban', adminId: string, reason?: string, auditContext?: any) {
    return await db.transaction(async (tx) => {
      const image = await tx.query.agentImages.findFirst({
        where: eq(agentImages.id, imageId),
      });

      if (!image) throw AppError.notFound('Image not found');

      const newStatus = action === 'approve' ? 'approved' : action === 'reject' ? 'rejected' : 'banned';

      const [updatedImage] = await tx
        .update(agentImages)
        .set({ status: newStatus } as any)
        .where(eq(agentImages.id, imageId))
        .returning();

      logAudit({
        userId: adminId,
        action: `IMAGE_${newStatus.toUpperCase()}`,
        entityType: 'image',
        entityId: imageId,
        oldValue: { status: image.status },
        newValue: { status: newStatus, reason },
        ipAddress: auditContext?.ipAddress,
        userAgent: auditContext?.userAgent,
      });

      log.info('Image moderated', { imageId, action, adminId });
      return updatedImage;
    });
  }
}

export const moderationService = new ModerationService();
