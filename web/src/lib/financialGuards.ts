import type { CareSessionAllocation } from "@/types/ehr";

export interface ClaimGuardResult {
  allowed: boolean;
  reason?: string;
  requiresFreshApproval?: boolean;
}

/**
 * Client-side UX guardrail mirroring VitaSave backend financial invariants.
 * Authoritative enforcement and settlement arithmetic MUST always execute in FastAPI.
 */
export function evaluateCareSessionClaimGuard(params: {
  allocation: CareSessionAllocation;
  requestedAmountCents: number;
  freshPatientApprovalGranted: boolean;
  controlledEmergencyOverride: boolean;
}): ClaimGuardResult {
  const { allocation, requestedAmountCents, freshPatientApprovalGranted, controlledEmergencyOverride } =
    params;

  if (allocation.sessionStatus !== "active") {
    return {
      allowed: false,
      reason: `Care session is ${allocation.sessionStatus}. Claims cannot be submitted against closed or expired allocations; unused funds return under existing refund rules.`,
    };
  }

  if (!Number.isFinite(requestedAmountCents) || requestedAmountCents <= 0) {
    return {
      allowed: false,
      reason: "Claim amount must be greater than zero.",
    };
  }

  if (requestedAmountCents > allocation.remainingCents) {
    return {
      allowed: false,
      reason:
        "Requested claim exceeds this provider's remaining authorized care-session allocation. Submit an additional authorization request to the patient or caregiver first.",
      requiresFreshApproval: true,
    };
  }

  if (
    allocation.freshApprovalRequiredForNextClaim &&
    !freshPatientApprovalGranted &&
    !controlledEmergencyOverride
  ) {
    return {
      allowed: false,
      reason:
        "A prior claim has already been claimed or settled on this allocation. Care-session duration does not allow repeated unrestricted claims; fresh patient or caregiver approval is required.",
      requiresFreshApproval: true,
    };
  }

  return { allowed: true };
}
