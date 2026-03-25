import { db } from '../db/connection.js';
import { auditLogs } from '../db/schema/index.js';
import { getLogger } from './logger.js';

const log = getLogger('audit');

interface AuditParams {
  userId?: string;
  action: string;
  entityType: string;
  entityId?: string;
  oldValue?: Record<string, unknown>;
  newValue?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
}

/**
 * Log an audit event. This is the ONLY way to write to audit_logs.
 * Non-blocking — fires and forgets but logs any errors.
 */
export function logAudit(params: AuditParams): void {
  db.insert(auditLogs)
    .values({
      userId: params.userId || null,
      action: params.action,
      entityType: params.entityType,
      entityId: params.entityId || null,
      oldValue: params.oldValue || null,
      newValue: params.newValue || null,
      ipAddress: params.ipAddress || null,
      userAgent: params.userAgent || null,
    })
    .then(() => {
      log.debug('Audit logged', { action: params.action, entityType: params.entityType });
    })
    .catch((error: Error) => {
      log.error('Failed to write audit log', { error: error.message, action: params.action });
    });
}
