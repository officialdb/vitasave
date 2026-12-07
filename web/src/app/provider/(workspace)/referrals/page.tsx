"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  FileUp,
  Printer,
  Search,
  Share2,
  ShieldCheck,
} from "lucide-react";

import { useProviderWorkspace } from "@/components/provider/ProviderWorkspaceContext";
import { BackendGapNotice, InlineAlert, PanelCard, StatusBadge } from "@/components/ui/Primitives";
import { formatDateTime } from "@/lib/currency";
import type { ExtendedReferralRecord } from "@/types/ehr";

export default function ProviderReferralsPage() {
  const {
    user,
    facilityConfig,
    allFacilityConfigs,
    networkProviders,
    patients,
    referrals,
    setReferrals,
    setSharingGrants,
    previewRecordsActive,
    enablePreviewRecords,
  } = useProviderWorkspace();

  const [referralMode, setReferralMode] = useState<"vitasave_network" | "external_provider">(
    "vitasave_network",
  );
  const [directorySearch, setDirectorySearch] = useState("");
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id || "");
  const [targetNetworkId, setTargetNetworkId] = useState(
    allFacilityConfigs.find((f) => f.providerId !== facilityConfig.providerId)?.providerId || "",
  );
  const [externalName, setExternalName] = useState("");
  const [externalPhone, setExternalPhone] = useState("");
  const [externalAddress, setExternalAddress] = useState("");
  const [requestedService, setRequestedService] = useState("");
  const [reason, setReason] = useState("");
  const [shareClinicalHistory, setShareClinicalHistory] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);
  const [printableReferral, setPrintableReferral] = useState<ExtendedReferralRecord | null>(null);

  // Merge live FastAPI directory providers with configured HMS partners so verified VitaSave providers take priority
  const searchableProviders = useMemo(() => {
    const base =
      networkProviders.length > 0
        ? networkProviders.map((p) => ({
            id: p.id,
            name: p.name,
            category: p.category,
            city: p.city || "Lagos",
            services: p.services,
          }))
        : allFacilityConfigs
            .filter((f) => f.providerId !== facilityConfig.providerId)
            .map((f) => ({
              id: f.providerId,
              name: f.providerName,
              category: f.providerType,
              city: f.branches[0]?.city || "Lagos",
              services: f.services.map((s) => s.name),
            }));

    const q = directorySearch.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.services.some((s) => s.toLowerCase().includes(q)),
    );
  }, [networkProviders, allFacilityConfigs, facilityConfig.providerId, directorySearch]);

  function handleCreateReferral(e: React.FormEvent) {
    e.preventDefault();
    const patient = patients.find((p) => p.id === selectedPatientId) || patients[0];
    if (!patient || !requestedService.trim() || !reason.trim()) return;

    if (referralMode === "vitasave_network") {
      const target = searchableProviders.find((p) => p.id === targetNetworkId) || searchableProviders[0];
      if (!target) return;

      const grantId = shareClinicalHistory ? `shr-${Date.now()}` : null;
      if (shareClinicalHistory && grantId) {
        setSharingGrants((prev) => [
          {
            id: grantId,
            patientId: patient.id,
            patientName: patient.fullName,
            originProviderId: facilityConfig.providerId,
            originProviderName: facilityConfig.providerName,
            targetProviderId: target.id,
            targetProviderName: target.name,
            allowedCategories: ["allergies", "encounters", "lab_results", "prescriptions"],
            patientConsentStatus: "pending",
            providerApprovalStatus: "approved",
            expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
            purpose: `Referral: ${requestedService.trim()}`,
            createdAt: new Date().toISOString(),
          },
          ...prev,
        ]);
      }

      const ref: ExtendedReferralRecord = {
        id: `ref-${Date.now()}`,
        patientId: patient.id,
        patientName: patient.fullName,
        referralCategory: "vitasave_network",
        fromProviderId: facilityConfig.providerId,
        fromProviderName: facilityConfig.providerName,
        toProviderId: target.id,
        toProviderName: target.name,
        externalContactPhone: null,
        externalAddress: null,
        requestedService: requestedService.trim(),
        reason: reason.trim(),
        encounterId: null,
        careSessionId: null,
        sharedGrantId: grantId,
        patientAuthorizationStatus: "pending",
        status: "pending",
        externalReportName: null,
        externalReportUploader: null,
        externalReportVerification: null,
        createdAt: new Date().toISOString(),
      };
      setReferrals((prev) => [ref, ...prev]);
      setNotice(
        `Electronic VitaSave network referral sent to ${target.name}. Patient authorization requested.`,
      );
    } else {
      if (!externalName.trim()) return;
      const extRef: ExtendedReferralRecord = {
        id: `ref-${Date.now()}`,
        patientId: patient.id,
        patientName: patient.fullName,
        referralCategory: "external_provider",
        fromProviderId: facilityConfig.providerId,
        fromProviderName: facilityConfig.providerName,
        toProviderId: null,
        toProviderName: externalName.trim(),
        externalContactPhone: externalPhone.trim() || "Not specified",
        externalAddress: externalAddress.trim() || "Not specified",
        requestedService: requestedService.trim(),
        reason: reason.trim(),
        encounterId: null,
        careSessionId: null,
        sharedGrantId: null,
        patientAuthorizationStatus: "not_applicable",
        status: "pending",
        externalReportName: null,
        externalReportUploader: null,
        externalReportVerification: null,
        createdAt: new Date().toISOString(),
      };
      setReferrals((prev) => [extRef, ...prev]);
      setPrintableReferral(extRef);
      setNotice(
        `External non-VitaSave referral logged for ${externalName.trim()}. Printable referral letter generated; not settled via VitaSave.`,
      );
    }

    setRequestedService("");
    setReason("");
    setExternalName("");
    setExternalPhone("");
    setExternalAddress("");
  }

  function handleUploadExternalReport(refId: string) {
    setReferrals((prev) =>
      prev.map((r) =>
        r.id === refId
          ? {
              ...r,
              status: "completed",
              externalReportName: `external-report-${refId.slice(-4)}.pdf`,
              externalReportUploader: `${user.full_name || user.email} (${facilityConfig.providerName})`,
              externalReportVerification: "verified",
            }
          : r,
      ),
    );
    setNotice("External report attached with uploader source and verification status preserved.");
  }

  function downloadReferralLetter(ref: ExtendedReferralRecord) {
    const content = [
      "VITASAVE CLINICAL REFERRAL LETTER",
      "--------------------------------------------------",
      `Date: ${formatDateTime(ref.createdAt)}`,
      `From Facility: ${ref.fromProviderName}`,
      `Referred To (External): ${ref.toProviderName}`,
      `External Contact: ${ref.externalContactPhone || "N/A"} | ${ref.externalAddress || "N/A"}`,
      `Patient: ${ref.patientName}`,
      `Requested Service: ${ref.requestedService}`,
      `Clinical Reason: ${ref.reason}`,
      "--------------------------------------------------",
      "Notice: This external provider is outside the VitaSave electronic network.",
      "Financial settlement does not occur automatically through VitaSave.",
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `referral-letter-${ref.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#1a1c21]">Provider Referral Network</h1>
        <p className="text-sm text-[#434655]">
          Prioritize verified VitaSave network partners for electronic referrals and record sharing, or issue printable letters for external non-VitaSave providers.
        </p>
      </div>

      {!previewRecordsActive && (
        <BackendGapNotice
          endpoint="/api/v1/provider/referrals"
          requirement="FastAPI currently scopes /api/v1/referrals to patients only. Provider-scoped referral creation, network/external distinction, and external report attachments require backend referral extensions."
          previewActive={false}
          onEnablePreview={enablePreviewRecords}
        />
      )}

      {notice && <InlineAlert tone="success" message={notice} />}

      {/* Create Network vs External Referral */}
      <PanelCard
        title="Create Patient Referral"
        subtitle="VitaSave verified providers appear first; external providers never require prior VitaSave registration"
      >
        <div className="mb-4 inline-flex rounded-lg border border-[#c4c5d7] bg-[#f3f3fa] p-1">
          <button
            type="button"
            onClick={() => setReferralMode("vitasave_network")}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold ${
              referralMode === "vitasave_network" ? "bg-[#0030a0] text-white" : "text-[#434655]"
            }`}
          >
            VitaSave Network Referral (Preferred)
          </button>
          <button
            type="button"
            onClick={() => setReferralMode("external_provider")}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold ${
              referralMode === "external_provider" ? "bg-[#0030a0] text-white" : "text-[#434655]"
            }`}
          >
            External Non-VitaSave Provider
          </button>
        </div>

        <form onSubmit={handleCreateReferral} className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#1a1c21]">Patient</label>
            <select
              value={selectedPatientId || patients[0]?.id || ""}
              onChange={(e) => setSelectedPatientId(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm"
            >
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.fullName} ({p.mrn})
                </option>
              ))}
            </select>
          </div>

          {referralMode === "vitasave_network" ? (
            <div>
              <label className="block text-xs font-semibold text-[#1a1c21]">
                Verified VitaSave Target Provider
              </label>
              <div className="mt-1 space-y-2">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-[#434655]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={directorySearch}
                    onChange={(e) => setDirectorySearch(e.target.value)}
                    placeholder="Filter network providers by service or city..."
                    className="w-full rounded-lg border border-[#c4c5d7] bg-white py-1.5 pr-3 pl-8 text-xs"
                  />
                </div>
                <select
                  value={targetNetworkId}
                  onChange={(e) => setTargetNetworkId(e.target.value)}
                  className="w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm"
                >
                  {searchableProviders.map((prov) => (
                    <option key={prov.id} value={prov.id}>
                      {prov.name} ({prov.category} · {prov.city})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#1a1c21]">
                  External Provider / Facility Name
                </label>
                <input
                  type="text"
                  required
                  value={externalName}
                  onChange={(e) => setExternalName(e.target.value)}
                  placeholder="External clinic, lab, or hospital name"
                  className="mt-1 w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-sm"
                />
              </div>
              <input
                type="text"
                value={externalPhone}
                onChange={(e) => setExternalPhone(e.target.value)}
                placeholder="External phone"
                className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={externalAddress}
                onChange={(e) => setExternalAddress(e.target.value)}
                placeholder="External address"
                className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#1a1c21]">
              Requested Service
            </label>
            <input
              type="text"
              required
              value={requestedService}
              onChange={(e) => setRequestedService(e.target.value)}
              placeholder="e.g. Echocardiogram, HbA1c, Specialist Review"
              className="mt-1 w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1a1c21]">
              Clinical Referral Reason
            </label>
            <input
              type="text"
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Summary indication for receiving clinician"
              className="mt-1 w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-sm"
            />
          </div>

          {referralMode === "vitasave_network" ? (
            <label className="sm:col-span-2 flex items-center gap-2 text-xs text-[#434655]">
              <input
                type="checkbox"
                checked={shareClinicalHistory}
                onChange={(e) => setShareClinicalHistory(e.target.checked)}
                className="h-4 w-4 accent-[#0030a0]"
              />
              Request patient authorization to share relevant allergies, encounters, and recent labs electronically
            </label>
          ) : (
            <div className="sm:col-span-2 rounded-lg border border-[#f57f17]/40 bg-[#fff8e1] px-3.5 py-2.5 text-xs text-[#92400e]">
              External referral notice: External facilities are not electronically integrated and are not financially settled through VitaSave care sessions.
            </div>
          )}

          <div className="sm:col-span-2 flex justify-end">
            <button
              type="submit"
              disabled={patients.length === 0}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0030a0] px-4 py-2 text-xs font-semibold text-white"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              {referralMode === "vitasave_network"
                ? "Send Electronic Referral"
                : "Create External Referral & Letter"}
            </button>
          </div>
        </form>
      </PanelCard>

      {/* Printable Referral Letter Preview */}
      {printableReferral && (
        <PanelCard
          title="Printable External Referral Letter"
          subtitle="Explicitly notes non-VitaSave integration status"
          actions={
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => downloadReferralLetter(printableReferral)}
                className="inline-flex items-center gap-1 rounded border border-[#0030a0] px-3 py-1.5 text-xs font-semibold text-[#0030a0]"
              >
                Download Letter
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1 rounded bg-[#0030a0] px-3 py-1.5 text-xs font-semibold text-white"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                Print
              </button>
            </div>
          }
        >
          <div className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-4 font-mono text-xs leading-relaxed text-[#1a1c21]">
            <p>
              <strong>FROM:</strong> {printableReferral.fromProviderName}
            </p>
            <p>
              <strong>TO (EXTERNAL):</strong> {printableReferral.toProviderName} (
              {printableReferral.externalContactPhone})
            </p>
            <p>
              <strong>PATIENT:</strong> {printableReferral.patientName}
            </p>
            <p>
              <strong>SERVICE REQUESTED:</strong> {printableReferral.requestedService}
            </p>
            <p>
              <strong>REASON:</strong> {printableReferral.reason}
            </p>
          </div>
        </PanelCard>
      )}

      {/* Referral Tracking List */}
      <PanelCard title="Outbound & Inbound Referrals">
        <div className="space-y-3">
          {referrals.map((ref) => (
            <div key={ref.id} className="rounded-xl border border-[#c4c5d7] bg-[#f9f9ff] p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {ref.referralCategory === "vitasave_network" ? (
                      <ShieldCheck className="h-4 w-4 text-[#2e7d32]" aria-hidden="true" />
                    ) : (
                      <ExternalLink className="h-4 w-4 text-[#b45309]" aria-hidden="true" />
                    )}
                    <span className="text-sm font-bold text-[#1a1c21]">
                      {ref.requestedService}
                    </span>
                    <StatusBadge
                      label={
                        ref.referralCategory === "vitasave_network"
                          ? "VitaSave Network"
                          : "External (Offline Settlement)"
                      }
                      tone={ref.referralCategory === "vitasave_network" ? "success" : "warning"}
                    />
                    <StatusBadge label={ref.status.replace("_", " ")} tone="info" />
                  </div>
                  <p className="mt-1 text-xs text-[#434655]">
                    Patient: <strong>{ref.patientName}</strong> · {ref.fromProviderName} &rarr;{" "}
                    {ref.toProviderName}
                  </p>
                  <p className="mt-0.5 text-xs text-[#434655]">{ref.reason}</p>
                  {ref.externalReportName && (
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded bg-white px-2.5 py-1 text-xs text-[#1a1c21]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2e7d32]" aria-hidden="true" />
                      Report: <strong>{ref.externalReportName}</strong> · Uploaded by{" "}
                      {ref.externalReportUploader} · Verification:{" "}
                      <span className="font-semibold">{ref.externalReportVerification}</span>
                    </p>
                  )}
                </div>

                {ref.referralCategory === "external_provider" && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setPrintableReferral(ref)}
                      className="inline-flex items-center gap-1 rounded border border-[#c4c5d7] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1a1c21]"
                    >
                      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                      Letter
                    </button>
                    {!ref.externalReportName && (
                      <button
                        type="button"
                        onClick={() => handleUploadExternalReport(ref.id)}
                        className="inline-flex items-center gap-1 rounded bg-[#0030a0] px-2.5 py-1.5 text-xs font-semibold text-white"
                      >
                        <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
                        Attach External Report
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </PanelCard>
    </div>
  );
}
