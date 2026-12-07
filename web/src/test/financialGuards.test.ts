import { describe, expect, it } from "vitest";

import { evaluateCareSessionClaimGuard } from "@/lib/financialGuards";
import type { CareSessionAllocation } from "@/types/ehr";

const baseAllocation: CareSessionAllocation = {
  careSessionId: "cs-1",
  tokenCode: "VS-A4K9",
  tokenExpiresAt: "2026-12-07T13:00:00Z",
  patientName: "Amina Ibrahim",
  patientId: "pat-1",
  providerId: "prov-1",
  providerName: "General Hospital Lagos",
  authorizedAllocationCents: 5000000,
  claimedCents: 0,
  remainingCents: 5000000,
  priorClaimSettled: false,
  freshApprovalRequiredForNextClaim: false,
  sessionStatus: "active",
};

describe("Care-session financial safeguards", () => {
  it("allows an initial partial claim within the authorized allocation", () => {
    const result = evaluateCareSessionClaimGuard({
      allocation: baseAllocation,
      requestedAmountCents: 1500000,
      freshPatientApprovalGranted: false,
      controlledEmergencyOverride: false,
    });
    expect(result.allowed).toBe(true);
  });

  it("blocks any claim exceeding the provider's remaining allocation", () => {
    const result = evaluateCareSessionClaimGuard({
      allocation: { ...baseAllocation, remainingCents: 1000000 },
      requestedAmountCents: 1500000,
      freshPatientApprovalGranted: true,
      controlledEmergencyOverride: false,
    });
    expect(result.allowed).toBe(false);
    expect(result.requiresFreshApproval).toBe(true);
  });

  it("blocks repeated claims after a settled claim unless fresh patient/caregiver approval is granted", () => {
    const afterFirstClaim: CareSessionAllocation = {
      ...baseAllocation,
      claimedCents: 1500000,
      remainingCents: 3500000,
      priorClaimSettled: true,
      freshApprovalRequiredForNextClaim: true,
    };

    const blocked = evaluateCareSessionClaimGuard({
      allocation: afterFirstClaim,
      requestedAmountCents: 500000,
      freshPatientApprovalGranted: false,
      controlledEmergencyOverride: false,
    });
    expect(blocked.allowed).toBe(false);
    expect(blocked.requiresFreshApproval).toBe(true);

    const approved = evaluateCareSessionClaimGuard({
      allocation: afterFirstClaim,
      requestedAmountCents: 500000,
      freshPatientApprovalGranted: true,
      controlledEmergencyOverride: false,
    });
    expect(approved.allowed).toBe(true);
  });

  it("blocks claims on closed or expired care sessions", () => {
    const closedResult = evaluateCareSessionClaimGuard({
      allocation: { ...baseAllocation, sessionStatus: "closed" },
      requestedAmountCents: 500000,
      freshPatientApprovalGranted: true,
      controlledEmergencyOverride: false,
    });
    expect(closedResult.allowed).toBe(false);
  });
});
