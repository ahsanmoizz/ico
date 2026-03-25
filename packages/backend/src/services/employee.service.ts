import { eq } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { users, employees } from '../db/schema/index.js';
import { AppError } from '../utils/api-error.js';
import { hashPassword } from '../utils/password.js';
import crypto from 'crypto';
import { logAudit } from '../utils/audit.js';
import { getLogger } from '../utils/logger.js';

const log = getLogger('employee-service');

export class EmployeeService {
  /**
   * Invites a new employee. Creates a user account with a secure random password
   * and an associated employee permissions record.
   */
  async inviteEmployee(payload: { email: string; name: string; permissions: any }, adminId: string, auditContext?: any) {
    return await db.transaction(async (tx) => {
      // 1. Check if user already exists
      const existingUser = await tx.query.users.findFirst({
        where: eq(users.email, payload.email),
      });

      if (existingUser) {
        throw AppError.badRequest('A user with this email already exists');
      }

      // Generate a strong temporary password (later emailed via NodeMailer)
      const tempPassword = crypto.randomBytes(16).toString('hex');
      const hashedPassword = await hashPassword(tempPassword);

      // 2. Create User Record
      const [newUser] = await tx
        .insert(users)
        .values({
          email: payload.email,
          passwordHash: hashedPassword,
          role: 'employee',
          isActive: true, // Employees are active by default upon creation
        })
        .returning();

      if (!newUser) throw AppError.internal('Failed to create user record for employee');

      // 3. Create Employee Details Record
      const employeePayload = {
        userId: newUser.id,
        name: payload.name,
        ...payload.permissions, // Boolean flags like canVerifyDocuments, canModerateImages
        status: 'active', // Maps to the employee suspension mechanism
      } as any;

      const [newEmployee] = await tx
        .insert(employees)
        .values(employeePayload)
        .returning();

      // 4. Audit Trail
      logAudit({
        userId: adminId,
        action: 'EMPLOYEE_INVITED',
        entityType: 'employee',
        entityId: newEmployee!.id,
        newValue: { email: payload.email, permissions: payload.permissions },
        ipAddress: auditContext?.ipAddress,
        userAgent: auditContext?.userAgent,
      });

      // TODO: (External) Email temp password and login link to employee

      log.info('Employee created successfully', { adminId, newUserId: newUser.id, employeeId: newEmployee!.id });
      return { employee: newEmployee, tempPassword }; // tempPassword returned for UI / testing purposes
    });
  }

  /**
   * Updates an existing employee's permissions or active status
   */
  async updateEmployee(employeeId: string, updates: Partial<typeof employees.$inferInsert>, adminId: string, auditContext?: any) {
    return await db.transaction(async (tx) => {
      const existing = await tx.query.employees.findFirst({
        where: eq(employees.id, employeeId),
      });

      if (!existing) throw AppError.notFound('Employee not found');

      // Prevent reassignment to a different user entirely
      const safeUpdates = { ...updates };
      delete (safeUpdates as any).userId;
      delete (safeUpdates as any).id;
      
      // Strip undefined
      Object.keys(safeUpdates).forEach(key => (safeUpdates as any)[key] === undefined && delete (safeUpdates as any)[key]);

      if (Object.keys(safeUpdates).length === 0) return existing;

      const [updatedEmployee] = await tx
        .update(employees)
        .set(safeUpdates as any)
        .where(eq(employees.id, employeeId))
        .returning();

      // Sync the user's root isActive status if the employee's status was toggled
      if (typeof safeUpdates.status === 'string') {
        await tx
          .update(users)
          .set({ isActive: safeUpdates.status === 'active' })
          .where(eq(users.id, existing.userId));
      }

      logAudit({
        userId: adminId,
        action: 'EMPLOYEE_UPDATED',
        entityType: 'employee',
        entityId: employeeId,
        oldValue: existing,
        newValue: updatedEmployee,
        ipAddress: auditContext?.ipAddress,
        userAgent: auditContext?.userAgent,
      });

      return updatedEmployee;
    });
  }
}

export const employeeService = new EmployeeService();
