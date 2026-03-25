import { eq } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { coinNetworks } from '../db/schema/index.js';
import { AppError } from '../utils/api-error.js';
import { logAudit } from '../utils/audit.js';
import { getLogger } from '../utils/logger.js';

const log = getLogger('coin-service');

export class CoinService {
  /**
   * Fetch all registered EVM coin networks.
   */
  async getNetworks(includeInactive = false) {
    const results = await db.query.coinNetworks.findMany();
    return includeInactive ? results : results.filter(n => n.isActive);
  }

  /**
   * Create a new Blockchain network config.
   */
  async createNetwork(data: Omit<typeof coinNetworks.$inferInsert, 'id' | 'createdAt' | 'updatedAt' | 'createdBy'>, adminId: string, auditContext?: any) {
    return await db.transaction(async (tx) => {
      const [newNetwork] = await tx
        .insert(coinNetworks)
        .values({
          ...data,
          createdBy: adminId,
        })
        .returning();

      logAudit({
        userId: adminId,
        action: 'COIN_NETWORK_CREATED',
        entityType: 'coin_network',
        entityId: newNetwork!.id,
        newValue: newNetwork,
        ipAddress: auditContext?.ipAddress,
        userAgent: auditContext?.userAgent,
      });

      log.info('Coin network created', { networkId: newNetwork!.id, symbol: newNetwork!.symbol });
      return newNetwork;
    });
  }

  /**
   * Update EVM connection params or pricing data.
   */
  async updateNetwork(id: string, updates: Partial<typeof coinNetworks.$inferInsert>, adminId: string, auditContext?: any) {
    return await db.transaction(async (tx) => {
      const existing = await tx.query.coinNetworks.findFirst({
        where: eq(coinNetworks.id, id),
      });

      if (!existing) throw AppError.notFound('Coin network not found');

      const safeUpdates = { ...updates };
      delete (safeUpdates as any).id;
      delete (safeUpdates as any).createdBy;
      
      const [updatedNetwork] = await tx
        .update(coinNetworks)
        .set({ ...safeUpdates, updatedAt: new Date() } as any)
        .where(eq(coinNetworks.id, id))
        .returning();

      logAudit({
        userId: adminId,
        action: 'COIN_NETWORK_UPDATED',
        entityType: 'coin_network',
        entityId: id,
        oldValue: existing,
        newValue: updatedNetwork,
        ipAddress: auditContext?.ipAddress,
        userAgent: auditContext?.userAgent,
      });

      return updatedNetwork;
    });
  }

  /**
   * Hard Delete network (Usually prefer toggling isActive, but keeping delete for utility).
   */
  async deleteNetwork(id: string, adminId: string, auditContext?: any) {
    return await db.transaction(async (tx) => {
      const existing = await tx.query.coinNetworks.findFirst({
        where: eq(coinNetworks.id, id),
      });

      if (!existing) throw AppError.notFound('Coin network not found');

      await tx.delete(coinNetworks).where(eq(coinNetworks.id, id));

      logAudit({
        userId: adminId,
        action: 'COIN_NETWORK_DELETED',
        entityType: 'coin_network',
        entityId: id,
        oldValue: existing,
        ipAddress: auditContext?.ipAddress,
        userAgent: auditContext?.userAgent,
      });

      log.info('Coin network deleted', { networkId: id });
      return true;
    });
  }
}

export const coinService = new CoinService();
