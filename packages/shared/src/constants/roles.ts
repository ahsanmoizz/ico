import { UserRole } from '../types/user.types.js';

export const ROLE_HIERARCHY: Record<UserRole, number> = {
  [UserRole.VISITOR]: 0,
  [UserRole.AGENT]: 1,
  [UserRole.EMPLOYEE]: 2,
  [UserRole.ADMIN]: 3,
};

export const PROTECTED_ROLES = [UserRole.AGENT, UserRole.EMPLOYEE, UserRole.ADMIN] as const;
export const ADMIN_ROLES = [UserRole.EMPLOYEE, UserRole.ADMIN] as const;
