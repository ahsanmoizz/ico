import { AgentStatus } from '../types/user.types.js';

/** Statuses where agent is visible on frontend */
export const VISIBLE_AGENT_STATUSES = [AgentStatus.APPROVED] as const;

/** Statuses where agent can log in */
export const LOGIN_ALLOWED_STATUSES = [
  AgentStatus.APPROVED,
  AgentStatus.PAUSED,
  AgentStatus.PRE_APPROVED,
  AgentStatus.PENDING_FINAL_APPROVAL,
] as const;

/** Statuses that are terminal (no further transitions) */
export const TERMINAL_STATUSES = [AgentStatus.EXITED] as const;

/** Online status thresholds — admin-configurable, these are defaults */
export const DEFAULT_ONLINE_THRESHOLDS = {
  onlineMinutes: 5, // green dot if seen within this
  recentDays: 3, // orange dot if seen within this
  // anything beyond recentDays = red dot
} as const;
