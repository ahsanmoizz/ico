import { db } from '../db/connection.js';
import { agents, users } from '../db/schema/index.js';
import { eq } from 'drizzle-orm';
import { getLogger } from '../utils/logger.js';
import { logAudit } from '../utils/audit.js';

const log = getLogger('export-service');

export class ExportService {
  /**
   * Generates a CSV string containing all agents.
   * Can be extended with filters like startDate/endDate later.
   */
  async exportAgentsCsv(adminId: string, auditContext?: any): Promise<string> {
    const rawData = await db
      .select({
        agent: agents,
        userEmail: users.email
      })
      .from(agents)
      .leftJoin(users, eq(agents.userId, users.id));

    const headers = [
      'ID',
      'User Email',
      'Agent Type',
      'Status',
      'First Name',
      'Last Name',
      'DOB',
      'WhatsApp',
      'Country',
      'State',
      'City',
      'Area',
      'Created At',
    ];

    const rows = rawData.map((row) => {
      const { agent, userEmail } = row;
      return [
        agent.id,
        userEmail || 'N/A',
        agent.agentType,
        agent.status,
        agent.firstName || '',
        agent.lastName || '',
        agent.dob ? new Date(agent.dob).toISOString().split('T')[0] : '',
        agent.whatsapp || '',
        agent.country,
        agent.state,
        agent.city,
        agent.area || '',
        agent.createdAt ? new Date(agent.createdAt).toISOString() : '',
      ];
    });

    const escapeCsv = (field: any) => {
      if (field === null || field === undefined) return '';
      const str = String(field);
      // Escape quotes and wrap in quotes if it contains comma, newline, or quote
      if (str.includes(',') || str.includes('\n') || str.includes('"')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(escapeCsv).join(',')),
    ].join('\n');

    logAudit({
      userId: adminId,
      action: 'DATA_EXPORTED',
      entityType: 'agent',
      entityId: 'ALL',
      newValue: { rowCount: rows.length, type: 'csv' },
      ipAddress: auditContext?.ipAddress,
      userAgent: auditContext?.userAgent,
    });

    log.info('Agent CSV data exported', { adminId, rows: rows.length });
    return csvContent;
  }
}

export const exportService = new ExportService();
