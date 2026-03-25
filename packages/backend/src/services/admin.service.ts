import { eq } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { agents, users } from '../db/schema/index.js';
import { AppError } from '../utils/api-error.js';
import jwt from 'jsonwebtoken';
import { getLogger } from '../utils/logger.js';
import { logAudit } from '../utils/audit.js';
import { emailService } from './email.service.js';

const log = getLogger('admin-service');
const JWT_SECRET = process.env['JWT_SECRET'] || 'dev-jwt-secret';

export class AdminService {
  /**
   * Pre-approves an agent (Stage 1 -> Stage 2).
   * Generates a precise 72hr JWT token the agent uses to submit Stage 2 documents.
   */
  async preApproveAgent(agentId: string, adminUserId: string, auditContext?: any) {
    return await db.transaction(async (tx) => {
      const agent = await tx.query.agents.findFirst({
        where: eq(agents.id, agentId),
      });

      if (!agent) throw AppError.notFound('Agent not found');
      if (agent.status !== 'pending_pre_approval') {
        throw AppError.badRequest(`Agent cannot be pre-approved from status: ${agent.status}`);
      }

      const user = await tx.query.users.findFirst({
        where: eq(users.id, agent.userId)
      });
      if (!user) throw AppError.internal('User record for agent missing');

      // 1. Update status
      const [updatedAgent] = await tx
        .update(agents)
        .set({
          status: 'pre_approved',
          preApprovedAt: new Date(),
          preApprovedBy: adminUserId,
        } as any)
        .where(eq(agents.id, agentId))
        .returning();

      // 2. Generate Stage 2 Token
      // This token ONLY grants access to the Stage 2 submission endpoint, nothing else.
      const stage2Token = jwt.sign(
        {
          userId: user.id,
          agentId: agent.id,
          email: user.email,
          purpose: 'stage2_registration',
        },
        JWT_SECRET,
        { expiresIn: '72h' }
      );

      // 3. Log Action
      logAudit({
        userId: adminUserId,
        action: 'AGENT_PRE_APPROVED',
        entityType: 'agent',
        entityId: agentId,
        oldValue: { status: agent.status },
        newValue: { status: 'pre_approved' },
        ipAddress: auditContext?.ipAddress,
        userAgent: auditContext?.userAgent,
      });

      // 4. Dispatch Email
      // Running asynchronously to avoid blocking the transaction return
      emailService.sendStage2Link(user.email, stage2Token).catch((err: Error) => {
        log.error('Failed to send stage 2 link email', { agentId, error: err.message });
      });

      log.info('Agent pre-approved', { agentId, adminUserId });
      return { agent: updatedAgent, stage2Token };
    });
  }

  /**
   * Reject Stage 1 application.
   */
  async rejectAgent(agentId: string, adminUserId: string, auditContext?: any) {
    return await db.transaction(async (tx) => {
      const agent = await tx.query.agents.findFirst({
        where: eq(agents.id, agentId),
      });

      if (!agent) throw AppError.notFound('Agent not found');
      if (agent.status !== 'pending_pre_approval') {
        throw AppError.badRequest(`Agent cannot be rejected from status: ${agent.status}`);
      }

      const [updatedAgent] = await tx
        .update(agents)
        .set({ status: 'rejected' } as any)
        .where(eq(agents.id, agentId))
        .returning();

      logAudit({
        userId: adminUserId,
        action: 'AGENT_REJECTED',
        entityType: 'agent',
        entityId: agentId,
        oldValue: { status: agent.status },
        newValue: { status: 'rejected' },
        ipAddress: auditContext?.ipAddress,
        userAgent: auditContext?.userAgent,
      });

      log.info('Agent rejected', { agentId, adminUserId });
      return updatedAgent;
    });
  }
}

export const adminService = new AdminService();
