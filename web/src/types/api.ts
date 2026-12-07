/**
 * Exact TypeScript contracts matching existing FastAPI backend schemas (app/schemas/*).
 * Do not diverge from backend field names; all monetary amounts are integer cents/kobo.
 */

export type UserRole =
  | "user"
  | "admin"
  | "super_admin"
  | "provider_admin"
  | "clinician"
  | "nurse"
  | "pharmacist"
  | "lab_technician"
  | "billing_clerk"
  | "receptionist"
  | "finance_approver"
  | "compliance_officer"
  | "provider_verifier"
  | "support_agent";

export interface UserRead {
  id: string;
  email: string;
  full_name: string | null;
  phone_number: string | null;
  role: UserRole | string;
  is_active: boolean;
  is_verified: boolean;
  pin_hash?: string | null;
  created_at: string;
  updated_at: string;
  provider_id?: string | null;
  branch_id?: string | null;
}

export interface TokenPair {
  access_token: string;
  refresh_token: string;
  token_type: string;
  user: UserRead;
}

export interface ProviderReview {
  author: string;
  rating: string;
  comment: string;
}

export interface ProviderRead {
  id: string;
  name: string;
  category: string;
  specialty: string | null;
  description: string | null;
  address: string | null;
  city: string | null;
  distance_km: number | null;
  rating: number;
  review_count: number;
  badge: string | null;
  is_verified: boolean;
  accepts_vitasave: boolean;
  phone: string | null;
  hours: string | null;
  specialties: string[];
  services: string[];
  facilities: string[];
  coverage: string[];
  reviews: ProviderReview[];
}

export interface ProviderSearchResponse {
  items: ProviderRead[];
}

export interface CareSessionRead {
  id: string;
  user_id: string;
  provider_name: string;
  provider_specialty: string | null;
  facility_name: string;
  status: "scheduled" | "active" | "waiting" | "closed" | "cancelled" | string;
  budget_cents: number;
  amount_used_cents: number;
  token_code: string | null;
  token_expires_at: string | null;
  started_at: string | null;
  ended_at: string | null;
  scheduled_at: string | null;
  notes: string | null;
}

export interface SessionTokenRead {
  session_id: string;
  token_code: string;
  token_expires_at: string;
  countdown_seconds: number;
}

export interface AuditEntry {
  action: string;
  at: string;
  note?: string | null;
}

export interface ClaimDocumentRead {
  title: string;
  url: string;
  document_type: string;
}

export interface ClaimRead {
  id: string;
  user_id: string;
  provider_id: string | null;
  provider_name: string;
  service_name: string;
  patient_name: string | null;
  claim_number: string;
  amount_cents: number;
  processing_fee_cents: number;
  net_payout_cents: number;
  status: string;
  authorization_status: string;
  date_of_service: string | null;
  processed_at: string | null;
  receipt_url: string | null;
  notes: string | null;
  documents: ClaimDocumentRead[];
  audit_trail: AuditEntry[];
}

export interface ReferralRead {
  id: string;
  user_id: string;
  from_provider_id: string | null;
  to_provider_id: string | null;
  from_provider_name: string;
  to_provider_name: string;
  service_name: string;
  status: string;
  budget_impact_cents: number;
  notes: string | null;
  accepted_at: string | null;
  declined_at: string | null;
  fulfilled_at: string | null;
  audit_trail: AuditEntry[];
}

export interface CaregiverRead {
  id: string;
  user_id: string;
  name: string;
  relationship_type: string;
  phone: string | null;
  email: string | null;
  access_level: string;
  status: string;
  invited_at: string | null;
  responded_at: string | null;
  notes: string | null;
  audit_trail: AuditEntry[];
}

export interface SupportTicketRead {
  id: string;
  user_id: string;
  topic: string;
  subject: string;
  description: string;
  priority: string;
  status: string;
  category: string;
  closed_at: string | null;
  audit_trail: AuditEntry[];
}

export interface WalletRead {
  id: string;
  user_id: string;
  currency_code: string;
  available_balance_cents: number;
  pending_balance_cents: number;
  autosave_enabled: boolean;
}

export interface WalletOverview {
  wallet: WalletRead;
  recent_transactions: Array<Record<string, unknown>>;
}

export interface KycProfileRead {
  id: string;
  user_id: string;
  tier: number;
  status: string;
  nin: string | null;
  bvn: string | null;
  date_of_birth: string | null;
  address: string | null;
  document_type: string | null;
  document_name: string | null;
  submitted_at: string | null;
  verified_at: string | null;
  rejected_at: string | null;
  rejection_reason: string | null;
}

export interface KycStatusResponse {
  profile: KycProfileRead;
  next_step: string;
  tier_label: string;
}

export interface NotificationRead {
  id: string;
  user_id: string;
  title: string;
  body: string;
  category: string;
  is_read: boolean;
  read_at: string | null;
  created_at: string;
}

export interface AdminDashboardOverview {
  total_users: number;
  active_users: number;
  verified_users: number;
  total_providers: number;
  claim_status_counts: Record<string, number>;
  referral_status_counts: Record<string, number>;
  caregiver_status_counts: Record<string, number>;
  support_ticket_status_counts: Record<string, number>;
}
