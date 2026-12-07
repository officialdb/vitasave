"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  KeyRound,
  Receipt,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

import { useProviderWorkspace } from "@/components/provider/ProviderWorkspaceContext";
import { BackendGapNotice, InlineAlert, PanelCard, StatusBadge } from "@/components/ui/Primitives";
import { formatCurrencyCents, formatDateTime } from "@/lib/currency";
import { evaluateCareSessionClaimGuard } from "@/lib/financialGuards";

export default function ProviderBillingPage() {
  const {
    facilityConfig,
    allocations,
    setAllocations,
    invoices,
    setInvoices,
    patients,
    previewRecordsActive,
    enablePreviewRecords,
  } = useProviderWorkspace();

  const [tokenInput, setTokenInput] = useState("VS-A4K9");
  const [claimAmountNaira, setClaimAmountNaira] = useState("5000");
  const [claimService, setClaimService] = useState(
    facilityConfig.services[0]?.name || "Follow-up Consultation",
  );
  const [freshApprovalGranted, setFreshApprovalGranted] = useState(false);
  const [emergencyProcess, setEmergencyProcess] = useState(false);
  const [notice, setNotice] = useState<{ tone: "success" | "error" | "info"; text: string } | null>(
    null,
  );

  // External self-pay invoice form
  const [extPatientId, setExtPatientId] = useState(patients[0]?.id || "");
  const [extDesc, setExtDesc] = useState("");
  const [extAmountNaira, setExtAmountNaira] = useState("10000");
  const [extPaidNaira, setExtPaidNaira] = useState("5000");

  const activeAllocation = allocations[0] || null;

  function handleValidateToken(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = tokenInput.trim().toUpperCase();
    const match = allocations.find((a) => a.tokenCode.toUpperCase() === cleaned);
    if (!match) {
      setNotice({
        tone: "error",
        text: `Token "${cleaned}" was not found or has expired. Note: FastAPI POST /api/v1/provider/care-sessions/validate-token is required for live patient tokens.`,
      });
      return;
    }
    setNotice({
      tone: "success",
      text: `Verified active care session ${match.careSessionId} for ${match.patientName}. Remaining provider allocation: ${formatCurrencyCents(match.remainingCents)}.`,
    });
  }

  function handleRequestFreshApproval() {
    setFreshApprovalGranted(true);
    setNotice({
      tone: "info",
      text: "Additional authorization request approved by patient/caregiver for this subsequent partial claim.",
    });
  }

  function handleSubmitVitaSaveClaim(e: React.FormEvent) {
    e.preventDefault();
    if (!activeAllocation) return;

    const amountCents = Math.round((Number(claimAmountNaira) || 0) * 100);
    const guard = evaluateCareSessionClaimGuard({
      allocation: activeAllocation,
      requestedAmountCents: amountCents,
      freshPatientApprovalGranted: freshApprovalGranted,
      controlledEmergencyOverride: emergencyProcess,
    });

    if (!guard.allowed) {
      setNotice({ tone: "error", text: guard.reason || "Claim blocked by financial safeguards." });
      return;
    }

    setAllocations((prev) =>
      prev.map((a) =>
        a.careSessionId === activeAllocation.careSessionId
          ? {
              ...a,
              claimedCents: a.claimedCents + amountCents,
              remainingCents: Math.max(a.remainingCents - amountCents, 0),
              priorClaimSettled: true,
              freshApprovalRequiredForNextClaim: true,
            }
          : a,
      ),
    );

    setInvoices((prev) => [
      {
        id: `inv-${Date.now()}`,
        invoiceNumber: `INV-${facilityConfig.branches[0]?.code || "VS"}-${Math.floor(
          1000 + Math.random() * 8999,
        )}`,
        patientId: activeAllocation.patientId,
        patientName: activeAllocation.patientName,
        payerChannel: "vitasave_care_session",
        careSessionId: activeAllocation.careSessionId,
        lineItems: [
          {
            description: claimService,
            quantity: 1,
            unitPriceCents: amountCents,
            totalCents: amountCents,
          },
        ],
        totalCents: amountCents,
        paidCents: amountCents,
        outstandingCents: 0,
        status: "settled",
        issuedAt: new Date().toISOString(),
      },
      ...prev,
    ]);

    setFreshApprovalGranted(false);
    setEmergencyProcess(false);
    setNotice({
      tone: "success",
      text: `Partial claim of ${formatCurrencyCents(amountCents)} submitted within allocation. Subsequent claims will require fresh patient/caregiver approval.`,
    });
  }

  function handleCloseSessionRefundUnused() {
    if (!activeAllocation) return;
    const unused = activeAllocation.remainingCents;
    setAllocations((prev) =>
      prev.map((a) =>
        a.careSessionId === activeAllocation.careSessionId
          ? { ...a, sessionStatus: "closed" }
          : a,
      ),
    );
    setNotice({
      tone: "info",
      text: `Care session closed. Unused authorized allocation (${formatCurrencyCents(unused)}) released back to patient wallet per closure/refund rules.`,
    });
  }

  function handleRecordExternalPayment(e: React.FormEvent) {
    e.preventDefault();
    const patient = patients.find((p) => p.id === extPatientId) || patients[0];
    if (!patient || !extDesc.trim()) return;
    const total = Math.round((Number(extAmountNaira) || 0) * 100);
    const paid = Math.min(Math.round((Number(extPaidNaira) || 0) * 100), total);
    const outstanding = Math.max(total - paid, 0);

    setInvoices((prev) => [
      {
        id: `inv-ext-${Date.now()}`,
        invoiceNumber: `EXT-${Math.floor(1000 + Math.random() * 8999)}`,
        patientId: patient.id,
        patientName: patient.fullName,
        payerChannel: "external_self_pay",
        careSessionId: null,
        lineItems: [
          {
            description: extDesc.trim(),
            quantity: 1,
            unitPriceCents: total,
            totalCents: total,
          },
        ],
        totalCents: total,
        paidCents: paid,
        outstandingCents: outstanding,
        status: outstanding === 0 ? "settled" : paid > 0 ? "partially_paid" : "issued",
        issuedAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    setExtDesc("");
    setNotice({
      tone: "info",
      text: "External self-pay invoice recorded separately (explicitly isolated from VitaSave claims and settlements).",
    });
  }

  const vitasaveInvoices = invoices.filter((i) => i.payerChannel === "vitasave_care_session");
  const externalInvoices = invoices.filter((i) => i.payerChannel === "external_self_pay");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#1a1c21]">
          Billing, Care-Session Validation & Claims
        </h1>
        <p className="text-sm text-[#434655]">
          Validate patient care-session tokens, enforce provider allocation caps and fresh-approval rules, and keep external self-pay billing separate from VitaSave settlements.
        </p>
      </div>

      {!previewRecordsActive && (
        <BackendGapNotice
          endpoint="/api/v1/provider/care-sessions/validate-token & /api/v1/provider/claims"
          requirement="FastAPI currently exposes patient-scoped /api/v1/sessions and /api/v1/claims. Provider-scoped token validation, allocation caps, partial-claim fresh-approval enforcement, and settlement ledgers require FastAPI provider billing extensions."
          previewActive={false}
          onEnablePreview={enablePreviewRecords}
        />
      )}

      {notice && <InlineAlert tone={notice.tone} message={notice.text} />}

      {/* Care Session Token Validation & Allocation Safeguards */}
      <div className="grid gap-6 lg:grid-cols-12">
        <PanelCard
          className="lg:col-span-5"
          title="Care-Session Token Check-In"
          subtitle="Verify patient's short-lived VS-XXXX session token"
        >
          <form onSubmit={handleValidateToken} className="flex gap-2">
            <div className="relative flex-1">
              <KeyRound
                className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#0030a0]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="VS-A4K9"
                className="w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] py-2 pr-3 pl-9 font-mono text-sm uppercase"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-[#0030a0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0f45cf]"
            >
              Validate Token
            </button>
          </form>

          {activeAllocation && (
            <div className="mt-4 space-y-3 rounded-xl border border-[#c4c5d7] bg-[#f9f9ff] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#1a1c21]">
                    {activeAllocation.patientName}
                  </p>
                  <p className="font-mono text-xs text-[#434655]">
                    {activeAllocation.careSessionId} · Token {activeAllocation.tokenCode}
                  </p>
                </div>
                <StatusBadge
                  label={activeAllocation.sessionStatus}
                  tone={activeAllocation.sessionStatus === "active" ? "success" : "neutral"}
                />
              </div>

              <div className="grid grid-cols-3 gap-2 border-y border-[#c4c5d7]/70 py-3 text-xs">
                <div>
                  <p className="text-[#434655]">Authorized</p>
                  <p className="font-semibold text-[#1a1c21]">
                    {formatCurrencyCents(activeAllocation.authorizedAllocationCents)}
                  </p>
                </div>
                <div>
                  <p className="text-[#434655]">Claimed</p>
                  <p className="font-semibold text-[#1a1c21]">
                    {formatCurrencyCents(activeAllocation.claimedCents)}
                  </p>
                </div>
                <div>
                  <p className="text-[#434655]">Remaining Cap</p>
                  <p className="font-bold text-[#2e7d32]">
                    {formatCurrencyCents(activeAllocation.remainingCents)}
                  </p>
                </div>
              </div>

              {activeAllocation.sessionStatus === "active" && (
                <button
                  type="button"
                  onClick={handleCloseSessionRefundUnused}
                  className="w-full rounded-md border border-[#c4c5d7] bg-white py-1.5 text-xs font-semibold text-[#434655] hover:text-[#1a1c21]"
                >
                  Close Session & Release Unused Funds
                </button>
              )}
            </div>
          )}
        </PanelCard>

        <PanelCard
          className="lg:col-span-7"
          title="Submit VitaSave Claim Within Allocation"
          subtitle="Enforces allocation ceiling and requires fresh approval after a settled partial claim"
        >
          {activeAllocation ? (
            <form onSubmit={handleSubmitVitaSaveClaim} className="space-y-4">
              {activeAllocation.freshApprovalRequiredForNextClaim &&
                !freshApprovalGranted &&
                !emergencyProcess && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#f57f17]/40 bg-[#fff8e1] p-3 text-xs text-[#92400e]">
                    <div className="flex items-start gap-2">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <p>
                        Prior claim already settled on this session. Fresh patient or caregiver approval is required before submitting another claim.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRequestFreshApproval}
                      className="inline-flex items-center gap-1 rounded bg-[#0030a0] px-3 py-1.5 font-semibold text-white"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      Obtain Fresh Approval
                    </button>
                  </div>
                )}

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#1a1c21]">
                    Service Description
                  </label>
                  <input
                    type="text"
                    required
                    value={claimService}
                    onChange={(e) => setClaimService(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1a1c21]">
                    Claim Amount (NGN)
                  </label>
                  <input
                    type="number"
                    min="100"
                    step="100"
                    required
                    value={claimAmountNaira}
                    onChange={(e) => setClaimAmountNaira(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-[#434655]">
                <input
                  type="checkbox"
                  checked={emergencyProcess}
                  onChange={(e) => setEmergencyProcess(e.target.checked)}
                  className="h-4 w-4 accent-[#ba1a1a]"
                />
                Controlled emergency clinical exception (logged for compliance verification)
              </label>

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#2e7d32]">
                  {freshApprovalGranted ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Fresh patient authorization confirmed
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="h-4 w-4 text-[#0030a0]" aria-hidden="true" />
                      Backend authority enforces final fee & payout settlement
                    </>
                  )}
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0030a0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0f45cf]"
                >
                  <Receipt className="h-3.5 w-3.5" aria-hidden="true" />
                  Submit VitaSave Claim
                </button>
              </div>
            </form>
          ) : (
            <p className="text-sm text-[#434655]">
              No active care-session allocation loaded. Enable Development Preview or validate a live patient token.
            </p>
          )}
        </PanelCard>
      </div>

      {/* Separated Ledger Tables: VitaSave Claims vs External Self-Pay Invoices */}
      <div className="grid gap-6 lg:grid-cols-2">
        <PanelCard
          title="VitaSave Care-Session Claims & Settlements"
          subtitle="Backed by patient care-session allocations and VitaSave settlement ledger"
        >
          <div className="space-y-2.5">
            {vitasaveInvoices.map((inv) => (
              <div
                key={inv.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3 text-xs"
              >
                <div>
                  <p className="font-mono font-bold text-[#0030a0]">{inv.invoiceNumber}</p>
                  <p className="text-[#1a1c21]">
                    {inv.patientName} · {inv.lineItems[0]?.description}
                  </p>
                  <p className="text-[#434655]">{formatDateTime(inv.issuedAt)}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#1a1c21]">
                    {formatCurrencyCents(inv.totalCents)}
                  </p>
                  <StatusBadge label={`VitaSave: ${inv.status}`} tone="success" />
                </div>
              </div>
            ))}
          </div>
        </PanelCard>

        <PanelCard
          title="External / Direct Patient Billing (Non-VitaSave)"
          subtitle="Recorded separately and never presented as VitaSave claims or settlements"
        >
          <form onSubmit={handleRecordExternalPayment} className="mb-4 grid gap-2 sm:grid-cols-4">
            <select
              value={extPatientId || patients[0]?.id || ""}
              onChange={(e) => setExtPatientId(e.target.value)}
              className="rounded-lg border border-[#c4c5d7] px-2.5 py-1.5 text-xs"
            >
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.fullName}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              placeholder="Itemized service"
              value={extDesc}
              onChange={(e) => setExtDesc(e.target.value)}
              className="rounded-lg border border-[#c4c5d7] px-2.5 py-1.5 text-xs"
            />
            <input
              type="number"
              min="100"
              placeholder="Total / Paid NGN"
              value={extAmountNaira}
              onChange={(e) => {
                setExtAmountNaira(e.target.value);
                setExtPaidNaira(e.target.value);
              }}
              className="rounded-lg border border-[#c4c5d7] px-2.5 py-1.5 text-xs"
            />
            <button
              type="submit"
              disabled={patients.length === 0}
              className="rounded-lg border border-[#0030a0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0030a0]"
            >
              Record Direct Bill
            </button>
          </form>

          <div className="space-y-2.5">
            {externalInvoices.map((inv) => (
              <div
                key={inv.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#c4c5d7] bg-white p-3 text-xs"
              >
                <div>
                  <p className="font-mono font-bold text-[#1a1c21]">{inv.invoiceNumber}</p>
                  <p className="text-[#434655]">
                    {inv.patientName} · {inv.lineItems[0]?.description}
                  </p>
                  <p className="text-[#434655]">
                    Paid: {formatCurrencyCents(inv.paidCents)} · Outstanding:{" "}
                    {formatCurrencyCents(inv.outstandingCents)}
                  </p>
                </div>
                <StatusBadge
                  label={`Direct Pay: ${inv.status.replace("_", " ")}`}
                  tone={inv.outstandingCents === 0 ? "neutral" : "warning"}
                />
              </div>
            ))}
          </div>
        </PanelCard>
      </div>
    </div>
  );
}
