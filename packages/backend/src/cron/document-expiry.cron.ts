import cron from 'node-cron';
import { eq, and, isNotNull, sql } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { documents, agents, users } from '../db/schema/index.js';
import { emailService } from '../services/email.service.js';
import { getLogger } from '../utils/logger.js';

const log = getLogger('cron-document-expiry');

/**
 * Job: Runs every day at 00:00 server time.
 * Finds approved documents that hit exactly 30 days until their explicit expiry date.
 */
export function startDocumentExpiryCron() {
  log.info('Initializing document expiry cron job (runs daily at 00:00)');
  
  // "0 0 * * *" = 12:00 AM every day
  cron.schedule('0 0 * * *', async () => {
    log.info('Running document expiry sweep');
    try {
      // Find all approved documents expiring in the next 30 days (buffer of 24h constraint)
      // where expiryReminderSent = false
      const expiringDocs = await db.query.documents.findMany({
        where: and(
          eq(documents.status, 'approved'),
          eq(documents.expiryReminderSent, false),
          isNotNull(documents.expiryDate),
          sql`${documents.expiryDate} <= NOW() + INTERVAL '30 days'`,
          sql`${documents.expiryDate} > NOW()`
        )
      });

      if (expiringDocs.length === 0) {
        log.info('No expiring documents found for today sweep');
        return;
      }

      log.info(`Found ${expiringDocs.length} documents hitting the 30-day expiry window`);

      for (const doc of expiringDocs) {
        try {
          const agent = await db.query.agents.findFirst({ where: eq(agents.id, doc.agentId) });
          if (!agent) continue;
          
          const user = await db.query.users.findFirst({ where: eq(users.id, agent.userId) });
          if (!user) continue;

          // Calculate exact days left to display in email
          const expiryDateObj = new Date(doc.expiryDate as any);
          const msLeft = expiryDateObj.getTime() - Date.now();
          const daysLeft = Math.ceil(msLeft / (1000 * 60 * 60 * 24));

          await emailService.sendDocumentExpiryWarning(
            user.email,
            doc.documentType,
            daysLeft
          );

          // Mark as sent
          await db.update(documents)
            .set({ expiryReminderSent: true } as any)
            .where(eq(documents.id, doc.id));
            
          log.info('Expiry warning sent successfully', { docId: doc.id, agentId: doc.agentId });
        } catch (e) {
          log.error('Failed to process single document expiry', { docId: doc.id, err: (e as Error).message });
        }
      }
      
    } catch (error) {
      log.error('Document expiry cron failed entirely', { error: (error as Error).message });
    }
  });
}
