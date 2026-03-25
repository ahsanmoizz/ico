// ─── Message Status ──────────────────────────────────────────
export enum MessageStatus {
  UNREAD = 'unread',
  READ = 'read',
  CONTACTING = 'contacting',
  CONTACTED = 'contacted',
  COMPLETED = 'completed',
}

// ─── Contact Type ────────────────────────────────────────────
export enum ContactType {
  SPOKEN = 'spoken',
  EMAIL = 'email',
  WHATSAPP = 'whatsapp',
  OTHER = 'other',
}

// ─── Visitor Message ─────────────────────────────────────────
export interface VisitorMessage {
  id: string;
  visitorIp: string;
  visitorCountry: string;
  visitorWhatsapp: string | null;
  visitorEmail: string;
  visitorLocation: string;
  messageText: string;
  createdAt: Date;
}

// ─── Message Recipient ──────────────────────────────────────
export interface MessageRecipient {
  id: string;
  messageId: string;
  agentId: string;
  status: MessageStatus;
  readAt: Date | null;
  transferredBy: string | null;
  transferredAt: Date | null;
}

// ─── Agent Note ──────────────────────────────────────────────
export interface AgentNote {
  id: string;
  messageRecipientId: string;
  agentId: string;
  noteText: string;
  contactType: ContactType;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Send Message DTO ────────────────────────────────────────
export interface SendMessageInput {
  agentIds: string[];
  visitorWhatsapp?: string;
  visitorEmail: string;
  visitorLocation: string;
  messageText: string;
  otpToken: string; // verified OTP token
}

// ─── Message List Item (agent view) ──────────────────────────
export interface MessageListItem {
  id: string;
  visitorEmail: string;
  visitorWhatsapp: string | null;
  visitorLocation: string;
  visitorCountry: string;
  messageText: string;
  status: MessageStatus;
  readAt: Date | null;
  notes: AgentNote[];
  createdAt: Date;
}

// ─── Admin Message View ──────────────────────────────────────
export interface AdminMessageView extends VisitorMessage {
  recipients: Array<{
    agentId: string;
    agentName: string;
    status: MessageStatus;
    notes: AgentNote[];
  }>;
}
