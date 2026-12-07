"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Landmark, ShieldAlert, XCircle } from "lucide-react";

import { BackendGapNotice, InlineAlert, PanelCard, StatusBadge } from "@/components/ui/Primitives";
import { ApiClientError } from "@/lib/api/client";
import { adminApi, sessionApi } from "@/lib/api/endpoints";
import { isDevPreviewAvailable } from "@/lib/config";
import { formatCurrencyCents, formatDateTime } from "@/lib/currency";
import { PREVIEW_ALLOCATIONS, PREVIEW_LEDGER } from "@/lib/preview/store";
import { canApproveAdminFinancials } from "@/lib/rbac";
import type { ClaimRead, UserRead } from "@/types/api";
import type { CareSessionAllocation, ImmutableLedgerEntry } from "@/types/ehr";

export default function AdminFinancePage() {
  const [currentUser, setCurrentUser] = useState<UserRead | null>(null);
  const [claims, setClaims] = useState<ClaimRead[]>([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [ledger, setLedger] = useState<ImmutableLedgerEntry[]>([]);
  const [sessions, setSessions] = useState<CareSessionAllocation[]>([]);
  const [previewActive, setPreviewActive] = useState(false);
  const [notice, setNotice] = useState<{ tone: "success" | "error" | "info"; text: string } | null>(
    null,
  );

  useEffect(() => {
    let active = true;
    Promise.all([
      sessionApi.me(),
      adminApi.listClaims(statusFilter ? { status: statusFilter } : undefined),
    ])
      .then(([me, clms]) => {
        if (!active) return;
        setCurrentUser(me.user);
        setClaims(clms);
      })
      .catch((err) => {
        if (!active) return;
        setNotice({
          tone: "info",
          text:
            err instanceof ApiClientError
              ? err.detail
              : "Connect FastAPI /api/v1/admin/claims for live claim settlement oversight.",
        });
      });
    return () => {
      active = false;
    };
  }, [statusFilter]);

  function enableFinancialPreview() {
    if (!isDevPreviewAvailable()) return;
    setPreviewActive(true);
    setLedger(PREVIEW_LEDGER);
    setSessions(PREVIEW_ALLOCATIONS);
  }

  async function handleClaimDecision(claimId: string, nextStatus: "approved" | "declined") {
    if (currentUser && !canApproveAdminFinancials(currentUser.role)) {
      setNotice({
        tone: "error",
        text: `Separation of duties: role "${currentUser.role}" cannot approve or reject financial claims. Requires "finance_approver" or "super_admin".`,
      });
      return;
    }

    try {
      const updated = await adminApi.updateClaim(claimId, { status: nextStatus });
      setClaims((prev) => prev.map((c) => (c.id === claimId ? updated : c)));
      setNotice({
        tone: "success",
        text: `Claim ${updated.claim_number} updated to ${updated.status}.`,
      });
    } catch (err) {
      setNotice({
        tone: "error",
        text: err instanceof ApiClientError ? err.detail : "Failed to update claim.",
      });
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#1a1c21]">
          Financial Management, Ledger & Reconciliation
        </h1>
        <p className="text-sm text-[#434655]">
          Care-session monitoring, claims management, disputes, settlements, wallet oversight, immutable ledger explorer, and reconciliation.
        </p>
      </div>

      {!previewActive && (
        <BackendGapNotice
          endpoint="/api/v1/admin/sessions, /wallets, /ledger, /settlements, /reconciliation"
          requirement="Claims oversight connects live to FastAPI /api/v1/admin/claims. Care-session escrow monitoring, immutable double-entry ledger, disputes, and settlement reconciliation require FastAPI financial extensions."
          previewActive={false}
          onEnablePreview={isDevPreviewAvailable() ? enableFinancialPreview : undefined}
        />
      )}

      {notice && <InlineAlert tone={notice.tone} message={notice.text} />}

      {/* Live Claims Queue */}
      <PanelCard
        title="Claims & Disputes Management"
        subtitle="Backed live by GET/PATCH /api/v1/admin/claims with maker-checker separation of duties"
        actions={
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter claims by status"
            className="rounded-lg border border-[#c4c5d7] bg-white px-3 py-1.5 text-xs font-medium"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="authorized">Authorized</option>
            <option value="approved">Approved</option>
            <option value="declined">Declined</option>
          </select>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#c4c5d7] text-xs uppercase tracking-wider text-[#434655]">
                <th className="py-2 pr-4">Claim #</th>
                <th className="py-2 pr-4">Provider & Service</th>
                <th className="py-2 pr-4">Gross Amount</th>
                <th className="py-2 pr-4">Net Payout (Server)</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 text-right">Financial Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c4c5d7]/60">
              {claims.map((claim) => (
                <tr key={claim.id}>
                  <td className="py-3 pr-4 font-mono text-xs font-bold text-[#0030a0]">
                    {claim.claim_number}
                  </td>
                  <td className="py-3 pr-4 text-xs">
                    <p className="font-semibold text-[#1a1c21]">{claim.provider_name}</p>
                    <p className="text-[#434655]">{claim.service_name}</p>
                  </td>
                  <td className="py-3 pr-4 text-xs font-semibold text-[#1a1c21]">
                    {formatCurrencyCents(claim.amount_cents)}
                  </td>
                  <td className="py-3 pr-4 text-xs font-semibold text-[#2e7d32]">
                    {formatCurrencyCents(claim.net_payout_cents)}
                  </td>
                  <td className="py-3 pr-4">
                    <StatusBadge
                      label={`${claim.status} (${claim.authorization_status})`}
                      tone={
                        claim.status === "approved"
                          ? "success"
                          : claim.status === "declined"
                            ? "danger"
                            : "warning"
                      }
                    />
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleClaimDecision(claim.id, "approved")}
                        className="inline-flex items-center gap-1 rounded bg-[#2e7d32] px-2.5 py-1 text-xs font-semibold text-white"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => handleClaimDecision(claim.id, "declined")}
                        className="inline-flex items-center gap-1 rounded border border-[#ba1a1a]/30 bg-[#fdecea] px-2.5 py-1 text-xs font-semibold text-[#ba1a1a]"
                      >
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Decline
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {claims.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-xs text-[#434655]">
                    No live claims found in FastAPI.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </PanelCard>

      {/* Immutable Ledger Explorer & Care-Session Monitoring */}
      <div className="grid gap-6 lg:grid-cols-12">
        <PanelCard
          className="lg:col-span-7"
          title="Immutable Double-Entry Ledger Explorer"
          subtitle="Append-only financial journal entries with integrity checksums"
        >
          {ledger.length === 0 ? (
            <div className="flex items-start gap-2.5 text-xs text-[#434655]">
              <Landmark className="mt-0.5 h-4 w-4 text-[#0030a0]" aria-hidden="true" />
              <p>
                Awaiting FastAPI <code className="font-mono">/api/v1/admin/ledger</code> endpoint, or click &ldquo;Load Development Preview&rdquo; above to inspect the ledger structure.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#c4c5d7] uppercase tracking-wider text-[#434655]">
                    <th className="py-2 pr-3">Entry Ref</th>
                    <th className="py-2 pr-3">Debit &rarr; Credit</th>
                    <th className="py-2 pr-3">Amount</th>
                    <th className="py-2">Checksum</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#c4c5d7]/60">
                  {ledger.map((row) => (
                    <tr key={row.id}>
                      <td className="py-2.5 pr-3 font-mono font-semibold text-[#0030a0]">
                        {row.entryReference}
                        <p className="font-sans text-[11px] font-normal text-[#434655]">
                          {formatDateTime(row.createdAt)}
                        </p>
                      </td>
                      <td className="py-2.5 pr-3 text-[#1a1c21]">
                        <p className="font-mono text-[11px]">{row.debitAccount}</p>
                        <p className="font-mono text-[11px] text-[#2e7d32]">
                          &rarr; {row.creditAccount}
                        </p>
                      </td>
                      <td className="py-2.5 pr-3 font-bold text-[#1a1c21]">
                        {formatCurrencyCents(row.amountCents, row.currencyCode)}
                      </td>
                      <td className="py-2.5 font-mono text-[11px] text-[#434655]">
                        {row.checksumHash}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </PanelCard>

        <PanelCard
          className="lg:col-span-5"
          title="Care-Session Allocation & Reconciliation"
          subtitle="Tracks reserved escrow, partial claims, and refund closures"
        >
          {sessions.length === 0 ? (
            <div className="flex items-start gap-2.5 text-xs text-[#434655]">
              <ShieldAlert className="mt-0.5 h-4 w-4 text-[#0030a0]" aria-hidden="true" />
              <p>
                Awaiting FastAPI <code className="font-mono">/api/v1/admin/sessions</code> endpoint.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {sessions.map((s) => (
                <div
                  key={s.careSessionId}
                  className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-[#0030a0]">
                      {s.careSessionId} ({s.tokenCode})
                    </span>
                    <StatusBadge label={s.sessionStatus} tone="success" />
                  </div>
                  <p className="mt-1 text-[#1a1c21]">
                    {s.patientName} at {s.providerName}
                  </p>
                  <p className="mt-1 text-[#434655]">
                    Authorized: {formatCurrencyCents(s.authorizedAllocationCents)} · Claimed:{" "}
                    {formatCurrencyCents(s.claimedCents)} · Remaining:{" "}
                    {formatCurrencyCents(s.remainingCents)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </PanelCard>
      </div>
    </div>
  );
}
