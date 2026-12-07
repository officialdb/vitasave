import { apiRequest } from "@/lib/api/client";
import type {
  AdminDashboardOverview,
  CaregiverRead,
  CareSessionRead,
  ClaimRead,
  KycStatusResponse,
  ProviderRead,
  ProviderSearchResponse,
  ReferralRead,
  SupportTicketRead,
  UserRead,
} from "@/types/api";
import type {
  AdmissionWardRecord,
  AppointmentItem,
  BreakGlassEvent,
  CareSessionAllocation,
  ClinicalPatient,
  EncounterRecord,
  ExtendedReferralRecord,
  ExternalAccessLog,
  ImmutableLedgerEntry,
  LabOrderRecord,
  PharmacyInventoryItem,
  PrescriptionRecord,
  ProviderInvoice,
  ProviderWorkspaceConfig,
  RecordSharingGrant,
  RiskAlert,
} from "@/types/ehr";

/**
 * Existing live FastAPI endpoints + documented FastAPI extension contracts.
 * Existing routes hit FastAPI directly through the HTTP-only session proxy.
 * Extension routes mark `expectExtensionEndpoint: true` so 404/501 responses surface
 * actionable backend dependency states instead of crashing or faking persistence.
 */

export const sessionApi = {
  async login(payload: { email: string; password: string }): Promise<{ user: UserRead }> {
    const res = await fetch("/api/session/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.detail || "Authentication failed");
    }
    return data as { user: UserRead };
  },

  async logout(): Promise<void> {
    await fetch("/api/session/logout", { method: "POST" });
  },

  async me(): Promise<{ user: UserRead | null }> {
    const res = await fetch("/api/session/me", { cache: "no-store" });
    if (!res.ok) return { user: null };
    return (await res.json()) as { user: UserRead | null };
  },
};

export const publicApi = {
  listProviders: (params?: { q?: string; category?: string }) =>
    apiRequest<ProviderSearchResponse>("/providers", { query: params }),
  getProvider: (id: string) => apiRequest<ProviderRead>(`/providers/${encodeURIComponent(id)}`),
  listFaqs: () => apiRequest<Array<{ title: string; body: string }>>("/support/faqs"),
  listTopics: () => apiRequest<Array<{ title: string; description: string }>>("/support/topics"),
};

export const adminApi = {
  // Existing live FastAPI endpoints
  getOverview: () => apiRequest<AdminDashboardOverview>("/admin/overview"),
  listUsers: (params?: { q?: string; role?: string; is_active?: boolean; is_verified?: boolean }) =>
    apiRequest<UserRead[]>("/admin/users", { query: params }),
  updateUser: (
    userId: string,
    payload: { full_name?: string; phone_number?: string; role?: string; is_active?: boolean; is_verified?: boolean },
  ) => apiRequest<UserRead>(`/admin/users/${encodeURIComponent(userId)}`, { method: "PATCH", body: payload }),

  listProviders: (params?: { q?: string; category?: string }) =>
    apiRequest<ProviderRead[]>("/admin/providers", { query: params }),
  createProvider: (payload: Partial<ProviderRead> & { name: string; category: string }) =>
    apiRequest<ProviderRead>("/admin/providers", { method: "POST", body: payload }),
  updateProvider: (providerId: string, payload: Partial<ProviderRead>) =>
    apiRequest<ProviderRead>(`/admin/providers/${encodeURIComponent(providerId)}`, {
      method: "PATCH",
      body: payload,
    }),
  deleteProvider: (providerId: string) =>
    apiRequest<{ message: string }>(`/admin/providers/${encodeURIComponent(providerId)}`, { method: "DELETE" }),

  listClaims: (params?: { status?: string; authorization_status?: string; provider_id?: string; user_id?: string }) =>
    apiRequest<ClaimRead[]>("/admin/claims", { query: params }),
  updateClaim: (
    claimId: string,
    payload: { status?: string; authorization_status?: string; receipt_url?: string; notes?: string },
  ) => apiRequest<ClaimRead>(`/admin/claims/${encodeURIComponent(claimId)}`, { method: "PATCH", body: payload }),

  listReferrals: (params?: { status?: string }) =>
    apiRequest<ReferralRead[]>("/admin/referrals", { query: params }),
  updateReferral: (referralId: string, payload: { status?: string; notes?: string }) =>
    apiRequest<ReferralRead>(`/admin/referrals/${encodeURIComponent(referralId)}`, {
      method: "PATCH",
      body: payload,
    }),

  listCaregivers: (params?: { status?: string; user_id?: string }) =>
    apiRequest<CaregiverRead[]>("/admin/caregivers", { query: params }),
  listTickets: (params?: { status?: string; priority?: string }) =>
    apiRequest<SupportTicketRead[]>("/admin/support/tickets", { query: params }),
  updateTicket: (ticketId: string, payload: { status?: string; priority?: string }) =>
    apiRequest<SupportTicketRead>(`/admin/support/tickets/${encodeURIComponent(ticketId)}`, {
      method: "PATCH",
      body: payload,
    }),
  closeTicket: (ticketId: string) =>
    apiRequest<SupportTicketRead>(`/admin/support/tickets/${encodeURIComponent(ticketId)}/close`, {
      method: "POST",
    }),

  // Documented FastAPI extensions required for full Admin Portal
  listPendingKyc: () =>
    apiRequest<KycStatusResponse[]>("/admin/kyc/pending", { expectExtensionEndpoint: true }),
  listSessionsMonitor: () =>
    apiRequest<CareSessionRead[]>("/admin/sessions", { expectExtensionEndpoint: true }),
  listLedger: () =>
    apiRequest<ImmutableLedgerEntry[]>("/admin/ledger", { expectExtensionEndpoint: true }),
  listRiskAlerts: () =>
    apiRequest<RiskAlert[]>("/admin/risk/alerts", { expectExtensionEndpoint: true }),
  listBreakGlassReviews: () =>
    apiRequest<BreakGlassEvent[]>("/admin/compliance/break-glass", { expectExtensionEndpoint: true }),
};

export const providerApi = {
  // Documented FastAPI extensions for HMS / Full EHR
  getFacilityConfig: () =>
    apiRequest<ProviderWorkspaceConfig>("/provider/profile", { expectExtensionEndpoint: true }),
  updateFacilityConfig: (payload: Partial<ProviderWorkspaceConfig>) =>
    apiRequest<ProviderWorkspaceConfig>("/provider/profile", {
      method: "PATCH",
      body: payload,
      expectExtensionEndpoint: true,
    }),
  listPatients: (q?: string) =>
    apiRequest<ClinicalPatient[]>("/provider/patients", { query: { q }, expectExtensionEndpoint: true }),
  registerPatient: (payload: Partial<ClinicalPatient>) =>
    apiRequest<ClinicalPatient>("/provider/patients", {
      method: "POST",
      body: payload,
      expectExtensionEndpoint: true,
    }),
  listEncounters: (patientId: string) =>
    apiRequest<EncounterRecord[]>(`/ehr/patients/${encodeURIComponent(patientId)}/encounters`, {
      expectExtensionEndpoint: true,
    }),
  listSharingGrants: (patientId?: string) =>
    apiRequest<RecordSharingGrant[]>("/ehr/sharing/grants", {
      query: { patient_id: patientId },
      expectExtensionEndpoint: true,
    }),
  triggerBreakGlass: (patientId: string, clinicalJustification: string) =>
    apiRequest<BreakGlassEvent>(`/ehr/patients/${encodeURIComponent(patientId)}/break-glass`, {
      method: "POST",
      body: { clinical_justification: clinicalJustification },
      expectExtensionEndpoint: true,
    }),
  listAccessLogs: (patientId: string) =>
    apiRequest<ExternalAccessLog[]>(`/ehr/patients/${encodeURIComponent(patientId)}/access-logs`, {
      expectExtensionEndpoint: true,
    }),
  listAppointments: () =>
    apiRequest<AppointmentItem[]>("/provider/appointments", { expectExtensionEndpoint: true }),
  listAdmissions: () =>
    apiRequest<AdmissionWardRecord[]>("/provider/admissions", { expectExtensionEndpoint: true }),
  listLabOrders: () =>
    apiRequest<LabOrderRecord[]>("/provider/lab/orders", { expectExtensionEndpoint: true }),
  listPrescriptions: () =>
    apiRequest<PrescriptionRecord[]>("/provider/pharmacy/prescriptions", { expectExtensionEndpoint: true }),
  listInventory: () =>
    apiRequest<PharmacyInventoryItem[]>("/provider/pharmacy/inventory", { expectExtensionEndpoint: true }),
  listReferrals: () =>
    apiRequest<ExtendedReferralRecord[]>("/provider/referrals", { expectExtensionEndpoint: true }),
  validateCareSessionToken: (tokenCode: string) =>
    apiRequest<CareSessionAllocation>("/provider/care-sessions/validate-token", {
      method: "POST",
      body: { token_code: tokenCode },
      expectExtensionEndpoint: true,
    }),
  listInvoices: () =>
    apiRequest<ProviderInvoice[]>("/provider/invoices", { expectExtensionEndpoint: true }),
};
