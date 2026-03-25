import { eq } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { users, agents, companies, agentImages } from '../db/schema/index.js';
import { hashPassword } from '../utils/password.js';
import { getLogger } from '../utils/logger.js';
import { AppError } from '../utils/api-error.js';
import crypto from 'crypto';
import type { Stage1IndividualDto, Stage1CompanyDto } from '../validators/agent.validators.js';

const log = getLogger('agent-service');

export class AgentService {
  /**
   * Register a new agent (Stage 1 - Individual)
   */
  async registerStage1Individual(data: Stage1IndividualDto, photoUrl?: string) {
    if (!photoUrl) {
      throw AppError.badRequest('Profile photo (selfie) is required');
    }

    return await db.transaction(async (tx) => {
      // 1. Check if user exists
      let user = await tx.query.users.findFirst({
        where: eq(users.email, data.email.toLowerCase()),
      });

      if (!user) {
        // Create user placeholder (cannot login yet)
        const placeholderPassword = await hashPassword(crypto.randomBytes(32).toString('hex'));
        const [newUser] = await tx
          .insert(users)
          .values({
            email: data.email.toLowerCase(),
            passwordHash: placeholderPassword,
            role: 'agent',
            isActive: true, // will be limited by agent status
          })
          .returning();
        user = newUser;
      }

      if (!user) throw AppError.internal('Failed to ensure user record');

      // 2. Check if agent already exists
      const existingAgent = await tx.query.agents.findFirst({
        where: eq(agents.userId, user.id),
      });

      if (existingAgent) {
        throw AppError.conflict('An agent application already exists for this email');
      }

      // 3. Create Agent record
      const [agent] = await tx
        .insert(agents)
        .values({
          userId: user.id,
          agentType: 'individual',
          status: 'pending_pre_approval',
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email.toLowerCase(),
          whatsapp: data.whatsapp,
          country: data.country,
          state: data.state,
          city: data.city,
          area: data.area,
          areaServiced: data.areaServiced,
          preApprovalDescription: data.preApprovalDescription,
          profilePhotoUrl: photoUrl,
        } as any) // Type check relaxed due to large schema
        .returning();

      if (!agent) throw AppError.internal('Failed to create agent record');

      // 4. Save photo to agent_images
      await tx.insert(agentImages).values({
        agentId: agent.id,
        imageUrl: photoUrl,
        imageType: 'profile',
        status: 'pending',
      });

      log.info('Stage 1 Individual registered', { agentId: agent.id });
      return agent;
    });
  }

  /**
   * Register a new agent (Stage 1 - Company)
   */
  async registerStage1Company(data: Stage1CompanyDto, logoUrl?: string) {
    if (!logoUrl) {
      throw AppError.badRequest('Company logo is required');
    }

    return await db.transaction(async (tx) => {
      // 1. Check if user exists
      let user = await tx.query.users.findFirst({
        where: eq(users.email, data.email.toLowerCase()),
      });

      if (!user) {
        const placeholderPassword = await hashPassword(crypto.randomBytes(32).toString('hex'));
        const [newUser] = await tx
          .insert(users)
          .values({
            email: data.email.toLowerCase(),
            passwordHash: placeholderPassword,
            role: 'agent',
          })
          .returning();
        user = newUser;
      }

      if (!user) throw AppError.internal('Failed to ensure user record');

      // 2. Check if agent already exists
      const existingAgent = await tx.query.agents.findFirst({
        where: eq(agents.userId, user.id),
      });

      if (existingAgent) {
        throw AppError.conflict('An agent application already exists for this email');
      }

      // 3. Create generic agent record
      const [agent] = await tx
        .insert(agents)
        .values({
          userId: user.id,
          agentType: 'company',
          status: 'pending_pre_approval',
          email: data.email.toLowerCase(),
          country: data.country,
          state: data.state,
          city: data.city,
          area: data.area,
          areaServiced: data.areaServiced,
          preApprovalDescription: data.preApprovalDescription,
          profilePhotoUrl: logoUrl,
        } as any)
        .returning();

      if (!agent) throw AppError.internal('Failed to create agent record');

      // 4. Create Company record
      await tx.insert(companies).values({
        agentId: agent.id,
        companyName: data.companyName,
        email: data.email.toLowerCase(),
        contactNumber: data.contactNumber,
        logoUrl: logoUrl,
        directorsNames: [],
      });

      // 5. Save photo to agent_images
      await tx.insert(agentImages).values({
        agentId: agent.id,
        imageUrl: logoUrl,
        imageType: 'profile',
        status: 'pending',
      });

      log.info('Stage 1 Company registered', { agentId: agent.id });
      return agent;
    });
  }
}

export const agentService = new AgentService();
