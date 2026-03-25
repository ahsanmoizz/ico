import { eq } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { agents, companies, agentImages, documents } from '../db/schema/index.js';
import { AppError } from '../utils/api-error.js';
import { getLogger } from '../utils/logger.js';
import { logAudit } from '../utils/audit.js';

const log = getLogger('profile-service');

export class ProfileService {
  /**
   * Fetches the full profile for an agent dashboard.
   */
  async getAgentProfile(userId: string) {
    const agent = await db.query.agents.findFirst({
      where: eq(agents.userId, userId),
      // With relationships cannot be explicitly typed if schemas are not fully cross-referenced in drizzle.
      // So we will fetch them manually to ensure TS is happy.
    });

    if (!agent) throw AppError.notFound('Agent profile not found');

    const [company, docs, images] = await Promise.all([
      agent.agentType === 'company' 
        ? db.query.companies.findFirst({ where: eq(companies.agentId, agent.id) }) 
        : Promise.resolve(null),
      db.query.documents.findMany({ where: eq(documents.agentId, agent.id) }),
      db.query.agentImages.findMany({ where: eq(agentImages.agentId, agent.id) }),
    ]);

    return {
      ...agent,
      company,
      documents: docs,
      images,
    };
  }

  /**
   * Update mutable profile fields (Privacy settings, Address, WhatsApp).
   */
  async updateProfile(userId: string, updateData: Partial<typeof agents.$inferInsert>, auditContext?: any) {
    return await db.transaction(async (tx) => {
      const agent = await tx.query.agents.findFirst({
        where: eq(agents.userId, userId),
      });

      if (!agent) throw AppError.notFound('Agent profile not found');

      // Prevent updating system-controlled fields
      const safeData = {
        whatsapp: updateData.whatsapp,
        officeAddress: updateData.officeAddress,
        latitude: updateData.latitude,
        longitude: updateData.longitude,
        showFirstName: updateData.showFirstName,
        showLastName: updateData.showLastName,
        showEmail: updateData.showEmail,
        showWhatsapp: updateData.showWhatsapp,
        showHomeAddress: updateData.showHomeAddress,
      };

      // Strip undefined
      Object.keys(safeData).forEach(key => (safeData as any)[key] === undefined && delete (safeData as any)[key]);

      if (Object.keys(safeData).length === 0) {
        return agent; // Nothing to update
      }

      const [updatedAgent] = await tx
        .update(agents)
        .set(safeData as any)
        .where(eq(agents.id, agent.id))
        .returning();

      logAudit({
        userId,
        action: 'AGENT_PROFILE_UPDATED',
        entityType: 'agent',
        entityId: agent.id,
        oldValue: agent, // Can be refined to only show changed fields
        newValue: updatedAgent,
        ipAddress: auditContext?.ipAddress,
        userAgent: auditContext?.userAgent,
      });

      log.info('Agent profile updated', { agentId: agent.id });
      return updatedAgent;
    });
  }
}

export const profileService = new ProfileService();
