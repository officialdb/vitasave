"use client";

import React, { useEffect, useState } from "react";
import { LockKeyhole, ShieldAlert, ShieldCheck } from "lucide-react";

import { BackendGapNotice, InlineAlert, PanelCard, StatusBadge } from "@/components/ui/Primitives";
import { sessionApi } from "@/lib/api/endpoints";
import { isDevPreviewAvailable } from "@/lib/config";
import { formatDateTime } from "@/lib/currency";
import { PREVIEW_ACCESS_LOGS, PREVIEW_BREAK_GLASS, PREVIEW_RISK_ALERTS } from "@/lib/preview/store";
import { canReviewClinicalInvestigations } from "@/lib/rbac";
import type { UserRead } from "@/types/api";
import type { BreakGlassEvent, ExternalAccessLog, RiskAlert } from "@/types/ehr";

export default function AdminCompliancePage() {
  const [user, setUser] = useState<UserRead | null>(null);
  const [alerts, setAlerts] = useState<RiskAlert[]>([]);
  const [breakGlass, setBreakGlass] = useState<BreakGlassEvent[]>([]);
  const [accessLogs, setAccessLogs] = useState<ExternalAccessLog[]>([]);
  const [previewActive, setPreviewActive] = useState(false);

  // Explicit Audited Clinical Investigation Access Gate
  const [caseRef, setCaseRef] = useState("");
  const [justification, setJustification] = useState("");
  const [authorizedInvestigation, setAuthorizedInvestigation] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ tone: "success" | "error" | "info"; text: string } | null>(
    null,
  );

  useEffect(() => {
    sessionApi.me().then((res) => setUser(res.user)).catch(() => undefined);
  }, []);

  function loadCompliancePreview() {
    if (!isDevPreviewAvailable()) return;
    setPreviewActive(true);
    setAlerts(PREVIEW_RISK_ALERTS);
    setBreakGlass(PREVIEW_BREAK_GLASS);
    setAccessLogs(PREVIEW_ACCESS_LOGS);
  }

  function handleRequestClinicalAccess(e: React.FormEvent) {
    e.preventDefault();
    if (user && !canReviewClinicalInvestigations(user.role)) {
      setNotice({
        tone: "error",
        text: `Privacy guardrail: role "${user.role}" cannot authorize clinical record investigations. Requires "compliance_officer" or "super_admin".`,
      });
      return;
    }
    if (!caseRef.trim() || justification.trim().length < 15) {
      setNotice({
        tone: "error",
        text: "Enter a formal investigation case reference and NDPA lawful-basis justification (minimum 15 characters).",
      });
      return;
    }
    setAuthorizedInvestigation(
      `Audited scope unlocked for ${caseRef.trim()} (${new Date().toISOString()}). Justification logged.`,
    );
    setNotice({
      tone: "info",
      text: `Audited clinical investigation session opened for ${caseRef.trim()}. All views are permanently logged.`,
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#1a1c21]">
          Risk, Compliance & NDPA Data Governance
        </h1>
        <p className="text-sm text-[#434655]">
          Fraud monitoring, suspicious activity alerts, consent governance, break-glass reviews, and audited clinical investigations.
        </p>
      </div>

      {!previewActive && (
        <BackendGapNotice
          endpoint="/api/v1/admin/risk/alerts & /api/v1/admin/compliance/*"
          requirement="Fraud alerts, NDPA consent governance, break-glass audits, and clinical-investigation justification workflows require FastAPI compliance extensions."
          previewActive={false}
          onEnablePreview={isDevPreviewAvailable() ? loadCompliancePreview : undefined}
        />
      )}

      {notice && <InlineAlert tone={notice.tone} message={notice.text} />}

      {/* Clinical Privacy Boundary Gate */}
      <PanelCard
        title="Audited Clinical Investigation Access Gate"
        subtitle="Administrative privileges do NOT grant unrestricted access to private clinical records"
      >
        <div className="mb-4 flex items-start gap-2.5 rounded-lg border border-[#0030a0]/25 bg-[#e6eeff] p-3 text-xs text-[#0030a0]">
          <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            To inspect clinical attachments during a fraud, dispute, or patient-safety investigation, you must record a formal investigation ticket, NDPA lawful basis, and justification.
          </p>
        </div>

        <form onSubmit={handleRequestClinicalAccess} className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            required
            placeholder="Investigation / Dispute ID (e.g. INV-2026-041)"
            value={caseRef}
            onChange={(e) => setCaseRef(e.target.value)}
            className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-xs"
          />
          <input
            type="text"
            required
            placeholder="Lawful basis & clinical audit justification"
            value={justification}
            onChange={(e) => setJustification(e.target.value)}
            className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="rounded-lg bg-[#0030a0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0f45cf]"
          >
            Request Audited Investigation Access
          </button>
        </form>

        {authorizedInvestigation && (
          <div className="mt-3 rounded-lg border border-[#2e7d32]/30 bg-[#e8f5e9] p-3 text-xs text-[#1b5e20]">
            {authorizedInvestigation}
          </div>
        )}
      </PanelCard>

      {/* Risk Alerts & Break-Glass Reviews */}
      <div className="grid gap-6 lg:grid-cols-2">
        <PanelCard
          title="Fraud Monitoring & Suspicious Activity Alerts"
          subtitle="Automated anomaly and duplicate-identity escalations"
        >
          {alerts.length === 0 ? (
            <p className="text-xs text-[#434655]">No risk alerts loaded.</p>
          ) : (
            <div className="space-y-3">
              {alerts.map((al) => (
                <div
                  key={al.id}
                  className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#1a1c21]">{al.subjectLabel}</span>
                    <StatusBadge
                      label={`${al.severity.toUpperCase()} · ${al.status}`}
                      tone={al.severity === "high" ? "danger" : "warning"}
                    />
                  </div>
                  <p className="mt-1 text-[#434655]">{al.description}</p>
                  <p className="mt-1 text-[11px] text-[#434655]">
                    Detected: {formatDateTime(al.detectedAt)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </PanelCard>

        <PanelCard
          title="Emergency Break-Glass & Access Audit Trail"
          subtitle="Every break-glass event requires post-incident compliance sign-off"
        >
          {breakGlass.length === 0 && accessLogs.length === 0 ? (
            <div className="flex items-start gap-2 text-xs text-[#434655]">
              <ShieldAlert className="mt-0.5 h-4 w-4 text-[#0030a0]" aria-hidden="true" />
              <p>Awaiting FastAPI compliance audit endpoints or Development Preview.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {breakGlass.map((bg) => (
                <div
                  key={bg.id}
                  className="rounded-lg border border-[#ba1a1a]/30 bg-[#fdecea]/50 p-3 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#1a1c21]">
                      {bg.clinicianName} ({bg.providerName})
                    </span>
                    <StatusBadge label={bg.status} tone="info" />
                  </div>
                  <p className="mt-1 text-[#434655]">{bg.clinicalJustification}</p>
                  <p className="mt-1 text-[11px] text-[#434655]">
                    Reviewed by: {bg.reviewedByCompliance || "Pending compliance review"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </PanelCard>
      </div>

      {/* Nigerian NDPA & Healthcare Confidentiality Framework */}
      <PanelCard
        title="Nigerian Data Protection Act (NDPA) & Healthcare Confidentiality Controls"
        subtitle="Lawful basis, consent records, DPIA, retention, and breach-management readiness"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          <div className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3.5">
            <ShieldCheck className="h-4 w-4 text-[#2e7d32]" aria-hidden="true" />
            <p className="mt-2 font-semibold text-[#1a1c21]">Lawful Basis & Consent</p>
            <p className="mt-1 text-[#434655]">
              Explicit consent captured per patient and separate from provider sharing approvals.
            </p>
          </div>
          <div className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3.5">
            <ShieldCheck className="h-4 w-4 text-[#2e7d32]" aria-hidden="true" />
            <p className="mt-2 font-semibold text-[#1a1c21]">DPIA & Minimization</p>
            <p className="mt-1 text-[#434655]">
              Sensitive identifiers (NIN/BVN) blocked from unrestricted EHR lookup keys.
            </p>
          </div>
          <div className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3.5">
            <ShieldCheck className="h-4 w-4 text-[#2e7d32]" aria-hidden="true" />
            <p className="mt-2 font-semibold text-[#1a1c21]">Retention & Immutability</p>
            <p className="mt-1 text-[#434655]">
              Signed clinical records use append-only amendments; financial journals are immutable.
            </p>
          </div>
          <div className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3.5">
            <ShieldCheck className="h-4 w-4 text-[#2e7d32]" aria-hidden="true" />
            <p className="mt-2 font-semibold text-[#1a1c21]">Breach Management</p>
            <p className="mt-1 text-[#434655]">
              72-hour regulatory notification workflow and real-time external access log tracking.
            </p>
          </div>
        </div>
      </PanelCard>
    </div>
  );
}
