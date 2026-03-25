// ─── User Roles ──────────────────────────────────────────────
export enum UserRole {
  VISITOR = 'visitor',
  AGENT = 'agent',
  ADMIN = 'admin',
  EMPLOYEE = 'employee',
}

// ─── Agent Status ────────────────────────────────────────────
export enum AgentStatus {
  PENDING_PRE_APPROVAL = 'pending_pre_approval',
  PRE_APPROVED = 'pre_approved',
  PENDING_FINAL_APPROVAL = 'pending_final_approval',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  BANNED = 'banned',
  PAUSED = 'paused',
  EXITED = 'exited',
}

// ─── Agent Type ──────────────────────────────────────────────
export enum AgentType {
  INDIVIDUAL = 'individual',
  COMPANY = 'company',
}

// ─── Base User ───────────────────────────────────────────────
export interface BaseUser {
  id: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  isEmailVerified: boolean;
  lastSeenAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

// ─── Token Payload ───────────────────────────────────────────
export interface TokenPayload {
  userId: string;
  email: string;
  role: UserRole;
}

// ─── Auth DTOs ───────────────────────────────────────────────
export interface RegisterInput {
  email: string;
  password: string;
  role?: UserRole;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: Omit<BaseUser, 'deletedAt'>;
  tokens: AuthTokens;
}
