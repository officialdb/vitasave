import { describe, expect, it } from "vitest";

import {
  canApproveAdminFinancials,
  canReviewClinicalInvestigations,
  hasAdminPortalAccess,
  hasProviderPortalAccess,
  resolveProviderCapabilities,
} from "@/lib/rbac";
import type { UserRead } from "@/types/api";

const makeUser = (role: string, isActive = true): UserRead => ({
  id: "u-1",
  email: "test@vitasave.ng",
  full_name: "Test User",
  phone_number: null,
  role,
  is_active: isActive,
  is_verified: true,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
});

describe("RBAC and tenant isolation boundaries", () => {
  it("blocks patient users from admin and provider portals", () => {
    const patient = makeUser("user");
    expect(hasAdminPortalAccess(patient)).toBe(false);
    expect(hasProviderPortalAccess(patient, false)).toBe(false);
    expect(hasProviderPortalAccess(patient, true)).toBe(false);
  });

  it("blocks inactive accounts even with privileged roles", () => {
    const suspendedAdmin = makeUser("super_admin", false);
    const suspendedClinician = makeUser("clinician", false);
    expect(hasAdminPortalAccess(suspendedAdmin)).toBe(false);
    expect(hasProviderPortalAccess(suspendedClinician, false)).toBe(false);
  });

  it("enforces separation of duties across internal admin roles", () => {
    expect(canApproveAdminFinancials("finance_approver")).toBe(true);
    expect(canApproveAdminFinancials("super_admin")).toBe(true);
    expect(canApproveAdminFinancials("compliance_officer")).toBe(false);
    expect(canApproveAdminFinancials("support_agent")).toBe(false);

    expect(canReviewClinicalInvestigations("compliance_officer")).toBe(true);
    expect(canReviewClinicalInvestigations("super_admin")).toBe(true);
    expect(canReviewClinicalInvestigations("finance_approver")).toBe(false);
  });

  it("tailors HMS navigation dynamically by provider type and internal capabilities", () => {
    const clinicNoLabNoPharm = resolveProviderCapabilities(
      {
        providerType: "clinic",
        hasInternalLab: false,
        hasInternalPharmacy: false,
        hasInpatientBeds: false,
      },
      "clinician",
    );
    expect(clinicNoLabNoPharm.showHospitalOperations).toBe(true);
    expect(clinicNoLabNoPharm.showLaboratory).toBe(false);
    expect(clinicNoLabNoPharm.showPharmacy).toBe(false);
    expect(clinicNoLabNoPharm.showInpatientWards).toBe(false);

    const hospitalFull = resolveProviderCapabilities(
      {
        providerType: "hospital",
        hasInternalLab: true,
        hasInternalPharmacy: true,
        hasInpatientBeds: true,
      },
      "facility_admin",
    );
    expect(hospitalFull.showLaboratory).toBe(true);
    expect(hospitalFull.showPharmacy).toBe(true);
    expect(hospitalFull.showInpatientWards).toBe(true);
    expect(hospitalFull.showFacilityConfig).toBe(true);

    const standaloneLab = resolveProviderCapabilities(
      {
        providerType: "laboratory",
        hasInternalLab: true,
        hasInternalPharmacy: false,
        hasInpatientBeds: false,
      },
      "lab_technician",
    );
    expect(standaloneLab.showLaboratory).toBe(true);
    expect(standaloneLab.showPharmacy).toBe(false);
    expect(standaloneLab.showHospitalOperations).toBe(false);
  });
});
