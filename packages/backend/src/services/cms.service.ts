import { eq, isNull, desc, and } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { pages } from '../db/schema/index.js';
import { AppError } from '../utils/api-error.js';
import { logAudit } from '../utils/audit.js';
import { getLogger } from '../utils/logger.js';

const log = getLogger('cms-service');

export class CmsService {
  async getPages(includeUnpublished = false) {
    const query = db.select().from(pages).where(isNull(pages.deletedAt)).orderBy(desc(pages.createdAt));
    const results = await query;
    return includeUnpublished ? results : results.filter(p => p.isPublished);
  }

  async getPageBySlug(slug: string) {
    const page = await db.query.pages.findFirst({
      where: and(eq(pages.slug, slug), isNull(pages.deletedAt)),
    });
    if (!page) throw AppError.notFound('Page not found');
    return page;
  }

  async createPage(data: Omit<typeof pages.$inferInsert, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'createdBy'>, adminId: string, auditContext?: any) {
    return await db.transaction(async (tx) => {
      // Ensure slug uniqueness
      const existing = await tx.query.pages.findFirst({
        where: and(eq(pages.slug, data.slug), isNull(pages.deletedAt)),
      });

      if (existing) throw AppError.badRequest('A page with this slug already exists');

      const [newPage] = await tx
        .insert(pages)
        .values({
          ...data,
          createdBy: adminId,
        })
        .returning();

      logAudit({
        userId: adminId,
        action: 'CMS_PAGE_CREATED',
        entityType: 'page',
        entityId: newPage!.id,
        newValue: newPage,
        ipAddress: auditContext?.ipAddress,
        userAgent: auditContext?.userAgent,
      });

      log.info('CMS page created', { pageId: newPage!.id, slug: newPage!.slug });
      return newPage;
    });
  }

  async updatePage(id: string, updates: Partial<typeof pages.$inferInsert>, adminId: string, auditContext?: any) {
    return await db.transaction(async (tx) => {
      const existing = await tx.query.pages.findFirst({
        where: and(eq(pages.id, id), isNull(pages.deletedAt)),
      });

      if (!existing) throw AppError.notFound('Page not found');

      const safeUpdates = { ...updates };
      delete (safeUpdates as any).id;
      delete (safeUpdates as any).createdBy;
      
      const [updatedPage] = await tx
        .update(pages)
        .set({ ...safeUpdates, updatedAt: new Date() } as any)
        .where(eq(pages.id, id))
        .returning();

      logAudit({
        userId: adminId,
        action: 'CMS_PAGE_UPDATED',
        entityType: 'page',
        entityId: id,
        oldValue: existing,
        newValue: updatedPage,
        ipAddress: auditContext?.ipAddress,
        userAgent: auditContext?.userAgent,
      });

      return updatedPage;
    });
  }

  async deletePage(id: string, adminId: string, auditContext?: any) {
    return await db.transaction(async (tx) => {
      const existing = await tx.query.pages.findFirst({
        where: and(eq(pages.id, id), isNull(pages.deletedAt)),
      });

      if (!existing) throw AppError.notFound('Page not found');

      // Soft delete
      const [deletedPage] = await tx
        .update(pages)
        .set({ deletedAt: new Date() })
        .where(eq(pages.id, id))
        .returning();

      logAudit({
        userId: adminId,
        action: 'CMS_PAGE_DELETED',
        entityType: 'page',
        entityId: id,
        oldValue: existing,
        ipAddress: auditContext?.ipAddress,
        userAgent: auditContext?.userAgent,
      });

      log.info('CMS page deleted', { pageId: id });
      return deletedPage;
    });
  }
}

export const cmsService = new CmsService();
