import type { AgentType, AgentStatus } from './user.types.js';

// ─── Privacy Settings ────────────────────────────────────────
export interface PrivacySettings {
  showFirstName: boolean;
  showLastName: boolean;
  showWhatsapp: boolean;
  showEmail: boolean;
  showOfficeAddress: boolean;
  showHomeAddress: boolean;
  showAreaServiced: boolean;
  showProfilePhoto: boolean;
}

export interface CompanyPrivacySettings extends PrivacySettings {
  showCompanyName: boolean;
  showDirectorsNames: boolean;
  showContactNumber: boolean;
  showWebsite: boolean;
  showLogo: boolean;
  showContactPerson: boolean;
  showContactPersonPhone: boolean;
}

// ─── Individual Agent ────────────────────────────────────────
export interface IndividualAgent {
  id: string;
  userId: string;
  agentType: AgentType.INDIVIDUAL;
  status: AgentStatus;
  firstName: string;
  lastName: string;
  dob: string;
  whatsapp: string;
  email: string;
  officeAddress: string;
  homeAddress: string;
  areaServiced: string;
  profilePhotoUrl: string | null;
  latitude: number | null;
  longitude: number | null;
  country: string;
  state: string;
  city: string;
  area: string;
  preApprovalDescription: string | null;
  isOnline: boolean;
  privacySettings: PrivacySettings;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Company Agent ───────────────────────────────────────────
export interface CompanyAgent {
  id: string;
  userId: string;
  agentType: AgentType.COMPANY;
  status: AgentStatus;
  companyName: string;
  directorsNames: string[];
  incorporationDate: string;
  contactNumber: string;
  email: string;
  websiteAddress: string | null;
  logoUrl: string | null;
  boardResolutionUrl: string | null;
  registrationNumber: string;
  officeAddress: string;
  branchAddress: string | null;
  managersName: string | null;
  managersWhatsapp: string | null;
  managersEmail: string | null;
  contactPerson: string | null;
  contactPersonPhone: string | null;
  areaServiced: string;
  latitude: number | null;
  longitude: number | null;
  country: string;
  state: string;
  city: string;
  area: string;
  preApprovalDescription: string | null;
  isOnline: boolean;
  privacySettings: CompanyPrivacySettings;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Union Type ──────────────────────────────────────────────
export type AgentProfile = IndividualAgent | CompanyAgent;

// ─── Agent Registration DTOs ─────────────────────────────────
export interface PreApprovalInput {
  agentType: AgentType;
  // Individual fields
  firstName?: string;
  lastName?: string;
  dob?: string;
  whatsapp?: string;
  email: string;
  officeAddress?: string;
  homeAddress?: string;
  areaServiced: string;
  profilePhotoUrl?: string;
  // Company fields
  companyName?: string;
  directorsNames?: string[];
  incorporationDate?: string;
  contactNumber?: string;
  websiteAddress?: string;
  logoUrl?: string;
  boardResolutionUrl?: string;
  // Location
  latitude?: number;
  longitude?: number;
  country: string;
  state: string;
  city: string;
  area: string;
  // Description
  preApprovalDescription: string;
}

// ─── Wallet Address ──────────────────────────────────────────
export interface WalletAddress {
  id: string;
  agentId: string;
  coinNetworkId: string;
  walletAddress: string;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Agent Search Filters ────────────────────────────────────
export interface AgentSearchFilters {
  country?: string;
  state?: string;
  city?: string;
  area?: string;
  agentType?: AgentType;
  isOnline?: boolean;
  page?: number;
  limit?: number;
}

// ─── Agent List Item (public view) ───────────────────────────
export interface AgentListItem {
  id: string;
  agentType: AgentType;
  displayName: string;
  profilePhotoUrl: string | null;
  country: string;
  state: string;
  city: string;
  area: string;
  areaServiced: string;
  isOnline: boolean;
  lastSeenAt: Date | null;
  latitude: number | null;
  longitude: number | null;
  walletBalances: WalletBalance[];
}

export interface WalletBalance {
  coinSymbol: string;
  coinName: string;
  balance: string;
  pricingValue: string;
  pricingCurrency: string;
}
