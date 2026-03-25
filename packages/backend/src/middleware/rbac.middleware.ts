import type { Request, Response, NextFunction } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { employees } from '../db/schema/index.js';

type PermissionKey =
  | 'canVerifyDocuments'
  | 'canApproveAgents'
  | 'canAcceptVideoQueue'
  | 'canCaptureVerificationImages'
  | 'canModerateImages';

/**
 * Role-based access control middleware.
 * Checks if req.user.role is one of the allowed roles.
 */
export function requireRole(...allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: { message: 'Authentication required', code: 'UNAUTHORIZED' },
      });
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        error: {
          message: `Access denied. Required roles: ${allowedRoles.join(', ')}`,
          code: 'FORBIDDEN',
        },
      });
      return;
    }

    next();
  };
}

/**
 * Permission-based access control for employees.
 * Checks if the employee has the specific permission flag set.
 * Admin role bypasses this check.
 */
export function requirePermission(permission: PermissionKey) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: { message: 'Authentication required', code: 'UNAUTHORIZED' },
      });
      return;
    }

    // Admin bypasses permission checks
    if (req.user.role === 'admin') {
      next();
      return;
    }

    if (req.user.role !== 'employee') {
      res.status(403).json({
        success: false,
        error: { message: 'Employee access required', code: 'FORBIDDEN' },
      });
      return;
    }

    // Check employee permission
    const employee = await db.query.employees.findFirst({
      where: eq(employees.userId, req.user.userId),
    });

    if (!employee || employee.status !== 'active') {
      res.status(403).json({
        success: false,
        error: { message: 'Employee account is not active', code: 'EMPLOYEE_INACTIVE' },
      });
      return;
    }

    if (!employee[permission]) {
      res.status(403).json({
        success: false,
        error: {
          message: `Missing permission: ${permission}`,
          code: 'INSUFFICIENT_PERMISSIONS',
        },
      });
      return;
    }

    next();
  };
}
