// ─── Employee Status ─────────────────────────────────────────
export enum EmployeeStatus {
  ACTIVE = 'active',
  PAUSED = 'paused',
  HIBERNATED = 'hibernated',
}

// ─── Employee Permissions ────────────────────────────────────
export interface EmployeePermissions {
  canVerifyDocuments: boolean;
  canApproveAgents: boolean;
  canAcceptVideoQueue: boolean;
  canCaptureVerificationImages: boolean;
}

// ─── Employee ────────────────────────────────────────────────
export interface Employee {
  id: string;
  userId: string;
  email: string;
  name: string;
  permissions: EmployeePermissions;
  status: EmployeeStatus;
  invitedByAdminId: string;
  invitedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Coin Network ────────────────────────────────────────────
export interface CoinNetwork {
  id: string;
  name: string;
  symbol: string;
  rpcUrl: string;
  contractAddress: string | null;
  pricingValue: string;
  pricingCurrency: string;
  isActive: boolean;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Document Types ──────────────────────────────────────────
export enum DocumentType {
  ID = 'id',
  CERTIFICATION = 'certification',
  ADDRESS_PROOF = 'address_proof',
  BOARD_RESOLUTION = 'board_resolution',
  SELFIE = 'selfie',
}

export enum DocumentStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export interface AgentDocument {
  id: string;
  agentId: string;
  documentType: DocumentType;
  fileUrl: string;
  fileName: string;
  mimeType: string;
  status: DocumentStatus;
  expiryDate: Date | null;
  expiryReminderSent: boolean;
  reviewedBy: string | null;
  reviewedAt: Date | null;
  reviewNote: string | null;
  uploadedAt: Date;
  createdAt: Date;
}

// ─── Image Types ─────────────────────────────────────────────
export enum ImageType {
  PROFILE = 'profile',
  ADDITIONAL = 'additional',
}

export enum ImageStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export interface AgentImage {
  id: string;
  agentId: string;
  imageUrl: string;
  imageType: ImageType;
  status: ImageStatus;
  approvedBy: string | null;
  approvedAt: Date | null;
  isVisibleOnMap: boolean;
  isVisibleOnList: boolean;
  createdAt: Date;
}

// ─── Verification Schedule ───────────────────────────────────
export enum VerificationStatus {
  SCHEDULED = 'scheduled',
  WAITING = 'waiting',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  RESCHEDULED = 'rescheduled',
}

export interface VerificationSchedule {
  id: string;
  agentId: string;
  scheduledDate: string;
  scheduledTimeStart: string;
  scheduledTimeEnd: string;
  status: VerificationStatus;
  assignedEmployeeId: string | null;
  queuePosition: number | null;
  startedAt: Date | null;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

// ─── CMS Page ────────────────────────────────────────────────
export interface CmsPage {
  id: string;
  title: string;
  slug: string;
  content: string;
  isPublished: boolean;
  sortOrder: number;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

// ─── Audit Log ───────────────────────────────────────────────
export interface AuditLog {
  id: string;
  userId: string | null;
  action: string;
  entityType: string;
  entityId: string;
  oldValue: Record<string, unknown> | null;
  newValue: Record<string, unknown> | null;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: Date;
}

// ─── Settings ────────────────────────────────────────────────
export interface SystemSetting {
  id: string;
  key: string;
  value: unknown;
  description: string;
  updatedBy: string;
  updatedAt: Date;
}
