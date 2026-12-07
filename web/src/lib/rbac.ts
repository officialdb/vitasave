import type { UserRead } from "@/types/api";
import type { ProviderType, ProviderWorkspaceConfig, StaffRole } from "@/types/ehr";

export const INTERNAL_ADMIN_ROLES = new Set([
  "admin",
  "super_admin",
  "operations_admin",
  "finance_approver",
  "compliance_officer",
  "provider_verifier",
  "support_agent",
]);

export const PROVIDER_STAFF_ROLES = new Set([
  "provider_admin",
  "facility_admin",
  "clinician",
  "nurse",
  "pharmacist",
  "lab_technician",
  "billing_clerk",
  "billing_officer",
  "receptionist",
]);

export function isInternalAdminRole(role?: string | null): boolean {
  return Boolean(role && INTERNAL_ADMIN_ROLES.has(role));
}

export function isProviderStaffRole(role?: string | null): boolean {
  return Boolean(role && PROVIDER_STAFF_ROLES.has(role));
}

export function hasProviderPortalAccess(user: UserRead | null, allowPreviewRole = false): boolean {
  if (!user || !user.is_active) return false;
  if (isProviderStaffRole(user.role)) return true;
  // In explicit non-production preview mode, admin/super_admin accounts can inspect provider workflows
  if (allowPreviewRole && isInternalAdminRole(user.role)) return true;
  return false;
}

export function hasAdminPortalAccess(user: UserRead | null): boolean {
  if (!user || !user.is_active) return false;
  return isInternalAdminRole(user.role);
}

export interface ProviderNavCapabilities {
  showClinicalEhr: boolean;
  showHospitalOperations: boolean;
  showInpatientWards: boolean;
  showLaboratory: boolean;
  showPharmacy: boolean;
  showReferrals: boolean;
  showBilling: boolean;
  showFacilityConfig: boolean;
}

/**
 * Tailors HMS navigation & workflows based on provider type, internal department configuration,
 * and authenticated staff role without duplicating separate apps.
 */
export function resolveProviderCapabilities(
  config: Pick<ProviderWorkspaceConfig, "providerType" | "hasInternalLab" | "hasInternalPharmacy" | "hasInpatientBeds">,
  staffRole: StaffRole | string,
): ProviderNavCapabilities {
  const isHospital = config.providerType === "hospital";
  const isClinic = config.providerType === "clinic";
  const isStandaloneLab = config.providerType === "laboratory";
  const isStandalonePharmacy = config.providerType === "pharmacy";

  const isAdmin = staffRole === "facility_admin" || staffRole === "provider_admin" || staffRole === "super_admin" || staffRole === "admin";
  const isClinical = isAdmin || staffRole === "clinician" || staffRole === "nurse";
  const isLab = isAdmin || staffRole === "lab_technician" || isClinical;
  const isPharm = isAdmin || staffRole === "pharmacist" || isClinical;
  const isBilling = isAdmin || staffRole === "billing_officer" || staffRole === "billing_clerk" || staffRole === "receptionist";

  return {
    showClinicalEhr: isClinical || isStandaloneLab || isStandalonePharmacy,
    showHospitalOperations: (isHospital || isClinic) && (isClinical || staffRole === "receptionist" || isAdmin),
    showInpatientWards: isHospital && config.hasInpatientBeds && (isClinical || isAdmin),
    showLaboratory: (isStandaloneLab || ((isHospital || isClinic) && config.hasInternalLab)) && isLab,
    showPharmacy: (isStandalonePharmacy || ((isHospital || isClinic) && config.hasInternalPharmacy)) && isPharm,
    showReferrals: true,
    showBilling: isBilling || isStandaloneLab || isStandalonePharmacy,
    showFacilityConfig: isAdmin,
  };
}

export function getProviderTypeLabel(type: ProviderType): string {
  switch (type) {
    case "hospital":
      return "Hospital";
    case "clinic":
      return "Clinic / Specialist Practice";
    case "laboratory":
      return "Diagnostic Laboratory";
    case "pharmacy":
      return "Community / Clinical Pharmacy";
  }
}

export function canApproveAdminFinancials(role?: string | null): boolean {
  return role === "finance_approver" || role === "super_admin";
}

export function canReviewClinicalInvestigations(role?: string | null): boolean {
  return role === "compliance_officer" || role === "super_admin";
}
