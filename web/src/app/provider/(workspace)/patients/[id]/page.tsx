"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  FileText,
  FlaskConical,
  Lock,
  Pill,
  Plus,
  Share2,
  ShieldAlert,
} from "lucide-react";

import { useProviderWorkspace } from "@/components/provider/ProviderWorkspaceContext";
import { EmptyState, InlineAlert, PanelCard, StatusBadge } from "@/components/ui/Primitives";
import { formatDateTime } from "@/lib/currency";
import { buildPatientFhirBundle } from "@/lib/fhir";
import { createClientId } from "@/lib/ids";
import type { EncounterRecord, RecordCategory, RecordProvenance } from "@/types/ehr";

type EhrTab =
  | "timeline"
  | "vitals_allergies"
  | "encounters"
  | "orders_rx"
  | "sharing_audit";

export default function PatientEhrChartPage() {
  const params = useParams<{ id: string }>();
  const patientId = params?.id;

  const {
    user,
    facilityConfig,
    patients,
    allergies,
    setAllergies,
    vitals,
    setVitals,
    encounters,
    setEncounters,
    diagnoses,
    setDiagnoses,
    prescriptions,
    setPrescriptions,
    labOrders,
    setLabOrders,
    documents,
    sharingGrants,
    setSharingGrants,
    accessLogs,
    setAccessLogs,
    breakGlassEvents,
    setBreakGlassEvents,
  } = useProviderWorkspace();

  const [activeTab, setActiveTab] = useState<EhrTab>("timeline");
  const [notice, setNotice] = useState<{ tone: "success" | "error" | "info"; text: string } | null>(
    null,
  );
  const [showFhirPreview, setShowFhirPreview] = useState(false);

  // Forms state
  const [bpSys, setBpSys] = useState("120");
  const [bpDia, setBpDia] = useState("80");
  const [hr, setHr] = useState("72");
  const [temp, setTemp] = useState("36.7");
  const [spo2, setSpo2] = useState("98");
  const [allergySub, setAllergySub] = useState("");
  const [allergyReact, setAllergyReact] = useState("");

  const [chiefComplaint, setChiefComplaint] = useState("");
  const [clinicalNotes, setClinicalNotes] = useState("");
  const [treatmentPlan, setTreatmentPlan] = useState("");
  const [icdCode, setIcdCode] = useState("I10");
  const [icdDisplay, setIcdDisplay] = useState("Essential hypertension");

  const [amendingEncounterId, setAmendingEncounterId] = useState<string | null>(null);
  const [amendmentReason, setAmendmentReason] = useState("");
  const [amendmentText, setAmendmentText] = useState("");

  const [medName, setMedName] = useState("");
  const [medDosage, setMedDosage] = useState("500mg");
  const [medFreq, setMedFreq] = useState("Twice daily");
  const [labTestName, setLabTestName] = useState("");

  const [breakGlassReason, setBreakGlassReason] = useState("");
  const [breakGlassActive, setBreakGlassActive] = useState(false);

  const patient = patients.find((p) => p.id === patientId);

  const currentProvenance = (): RecordProvenance => {
    const now = new Date().toISOString();
    return {
      originProviderId: facilityConfig.providerId,
      originProviderName: facilityConfig.providerName,
      facilityBranchName: facilityConfig.branches[0]?.name || facilityConfig.providerName,
      authorId: user.id,
      authorName: user.full_name || user.email,
      authorRole: user.role,
      createdAt: now,
      updatedAt: now,
      signedAt: null,
      signedBy: null,
      isSigned: false,
    };
  };

  // Origin-provider sharing filter:
  // A facility always sees its own originated records; external provider records are only visible
  // if there is an active approved sharing grant (or active break-glass event).
  const [nowTimestamp] = useState(() => Date.now());

  const activeIncomingGrant = useMemo(
    () =>
      sharingGrants.find(
        (g) =>
          g.patientId === patientId &&
          g.targetProviderId === facilityConfig.providerId &&
          g.patientConsentStatus === "granted" &&
          g.providerApprovalStatus === "approved" &&
          new Date(g.expiresAt).getTime() > nowTimestamp,
      ),
    [sharingGrants, patientId, facilityConfig.providerId, nowTimestamp],
  );

  const canViewExternalCategory = (originProviderId: string, cat: RecordCategory): boolean => {
    if (originProviderId === facilityConfig.providerId) return true;
    if (breakGlassActive) return true;
    if (!activeIncomingGrant) return false;
    return activeIncomingGrant.allowedCategories.includes(cat);
  };

  const patientAllergies = allergies.filter(
    (a) => a.patientId === patientId && canViewExternalCategory(a.provenance.originProviderId, "allergies"),
  );
  const patientVitals = vitals.filter(
    (v) => v.patientId === patientId && canViewExternalCategory(v.provenance.originProviderId, "vitals"),
  );
  const patientEncounters = encounters.filter(
    (e) =>
      e.patientId === patientId &&
      canViewExternalCategory(e.provenance.originProviderId, "encounters"),
  );
  const patientDiagnoses = diagnoses.filter(
    (d) =>
      d.patientId === patientId &&
      canViewExternalCategory(d.provenance.originProviderId, "diagnoses"),
  );
  const patientPrescriptions = prescriptions.filter(
    (rx) =>
      rx.patientId === patientId &&
      canViewExternalCategory(rx.provenance.originProviderId, "prescriptions"),
  );
  const patientLabs = labOrders.filter(
    (l) =>
      l.patientId === patientId &&
      canViewExternalCategory(l.provenance.originProviderId, "lab_results"),
  );
  const patientDocs = documents.filter(
    (d) =>
      d.patientId === patientId &&
      canViewExternalCategory(d.provenance.originProviderId, "documents"),
  );
  const patientGrants = sharingGrants.filter((g) => g.patientId === patientId);
  const patientAccessLogs = accessLogs.filter((l) => l.patientId === patientId);
  const patientBreakGlass = breakGlassEvents.filter((b) => b.patientId === patientId);

  if (!patient) {
    return (
      <PanelCard>
        <EmptyState
          title="Patient Chart Not Loaded"
          description="Select a patient from the Patient Registry or enable Development Preview."
          action={
            <Link
              href="/provider/patients"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0030a0] px-4 py-2 text-xs font-semibold text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Patients
            </Link>
          }
        />
      </PanelCard>
    );
  }

  const fhirBundle = buildPatientFhirBundle({
    patient,
    allergies: patientAllergies,
    vitals: patientVitals,
    encounters: patientEncounters,
    diagnoses: patientDiagnoses,
    prescriptions: patientPrescriptions,
    labOrders: patientLabs,
  });

  function handleRecordVitals(e: React.FormEvent) {
    e.preventDefault();
    setVitals((prev) => [
      {
        id: `vit-${Date.now()}`,
        patientId: patient!.id,
        encounterId: patientEncounters[0]?.id || null,
        recordedAt: new Date().toISOString(),
        systolicMmHg: Number(bpSys) || 120,
        diastolicMmHg: Number(bpDia) || 80,
        heartRateBpm: Number(hr) || 72,
        temperatureC: Number(temp) || 36.7,
        respiratoryRate: 16,
        spo2Percent: Number(spo2) || 98,
        weightKg: 68,
        provenance: { ...currentProvenance(), isSigned: true, signedAt: new Date().toISOString() },
      },
      ...prev,
    ]);
    setNotice({ tone: "success", text: "Vital signs recorded with clinician timestamp and provenance." });
  }

  function handleAddAllergy(e: React.FormEvent) {
    e.preventDefault();
    if (!allergySub.trim()) return;
    setAllergies((prev) => [
      {
        id: `alg-${Date.now()}`,
        patientId: patient!.id,
        substance: allergySub.trim(),
        category: "medication",
        reaction: allergyReact.trim() || "Documented hypersensitivity",
        severity: "moderate",
        clinicalStatus: "active",
        provenance: { ...currentProvenance(), isSigned: true, signedAt: new Date().toISOString() },
      },
      ...prev,
    ]);
    setAllergySub("");
    setAllergyReact("");
    setNotice({ tone: "success", text: "Allergy intolerance alert added to patient longitudinal profile." });
  }

  function handleCreateEncounter(e: React.FormEvent) {
    e.preventDefault();
    if (!chiefComplaint.trim()) return;
    const encId = createClientId("enc");
    const prov = currentProvenance();
    const newEnc: EncounterRecord = {
      id: encId,
      patientId: patient!.id,
      encounterClass: "outpatient",
      chiefComplaint: chiefComplaint.trim(),
      clinicalNotes: clinicalNotes.trim() || "Clinical assessment documented.",
      treatmentPlan: treatmentPlan.trim() || "Follow standard treatment guidance.",
      followUpInstruction: "Follow up as clinically indicated.",
      status: "in-progress",
      startedAt: new Date().toISOString(),
      endedAt: null,
      careSessionId: null,
      amendments: [],
      provenance: prov,
    };
    setEncounters((prev) => [newEnc, ...prev]);

    if (icdCode.trim() && icdDisplay.trim()) {
      setDiagnoses((prev) => [
        {
          id: `dx-${Date.now()}`,
          patientId: patient!.id,
          encounterId: encId,
          icd10Code: icdCode.trim(),
          display: icdDisplay.trim(),
          clinicalStatus: "active",
          verificationStatus: "provisional",
          notes: chiefComplaint.trim(),
          provenance: prov,
        },
        ...prev,
      ]);
    }

    setChiefComplaint("");
    setClinicalNotes("");
    setTreatmentPlan("");
    setNotice({
      tone: "success",
      text: "Clinical encounter created (unsigned draft). Sign the record once consultation is complete.",
    });
  }

  function handleSignEncounter(encounterId: string) {
    const enc = encounters.find((e) => e.id === encounterId);
    if (!enc || enc.provenance.originProviderId !== facilityConfig.providerId) return;
    const now = new Date().toISOString();
    setEncounters((prev) =>
      prev.map((e) =>
        e.id === encounterId
          ? {
              ...e,
              status: "finished",
              endedAt: now,
              provenance: {
                ...e.provenance,
                isSigned: true,
                signedAt: now,
                signedBy: user.full_name || user.email,
                updatedAt: now,
              },
            }
          : e,
      ),
    );
    setNotice({
      tone: "success",
      text: "Clinical note signed and locked. Corrections must now be recorded as immutable amendments.",
    });
  }

  function handleSubmitAmendment(e: React.FormEvent) {
    e.preventDefault();
    if (!amendingEncounterId || !amendmentReason.trim() || !amendmentText.trim()) return;
    const enc = encounters.find((item) => item.id === amendingEncounterId);
    if (!enc || enc.provenance.originProviderId !== facilityConfig.providerId) return;

    const now = new Date().toISOString();
    setEncounters((prev) =>
      prev.map((item) =>
        item.id === amendingEncounterId
          ? {
              ...item,
              status: "amended",
              amendments: [
                ...item.amendments,
                {
                  id: `amd-${Date.now()}`,
                  amendedAt: now,
                  amendedBy: user.full_name || user.email,
                  reason: amendmentReason.trim(),
                  previousSummary: item.treatmentPlan,
                  amendedSummary: amendmentText.trim(),
                },
              ],
              provenance: { ...item.provenance, updatedAt: now },
            }
          : item,
      ),
    );
    setAmendingEncounterId(null);
    setAmendmentReason("");
    setAmendmentText("");
    setNotice({
      tone: "info",
      text: "Amendment recorded immutably while preserving original signed clinical note.",
    });
  }

  function handleOrderMedication(e: React.FormEvent) {
    e.preventDefault();
    if (!medName.trim()) return;
    const isInternal = facilityConfig.hasInternalPharmacy;
    setPrescriptions((prev) => [
      {
        id: `rx-${Date.now()}`,
        patientId: patient!.id,
        encounterId: patientEncounters[0]?.id || "enc-new",
        medicationName: medName.trim(),
        dosage: medDosage,
        frequency: medFreq,
        durationDays: 14,
        quantityPrescribed: 28,
        quantityDispensed: 0,
        status: isInternal ? "ordered" : "referred_external",
        fulfilmentChannel: isInternal ? "internal_pharmacy" : "external_pharmacy",
        externalPharmacyName: isInternal ? null : "Referred to VitaSave Network Pharmacy",
        provenance: currentProvenance(),
      },
      ...prev,
    ]);
    setMedName("");
    setNotice({
      tone: "success",
      text: isInternal
        ? "Prescription sent to facility internal pharmacy queue."
        : "Facility has no internal pharmacy; prescription routed as external pharmacy fulfilment.",
    });
  }

  function handleOrderLab(e: React.FormEvent) {
    e.preventDefault();
    if (!labTestName.trim()) return;
    const isInternal = facilityConfig.hasInternalLab;
    setLabOrders((prev) => [
      {
        id: `lab-${Date.now()}`,
        patientId: patient!.id,
        encounterId: patientEncounters[0]?.id || "enc-new",
        testCode: "LAB-REQ",
        testName: labTestName.trim(),
        priority: "routine",
        sampleType: "Venous Blood",
        sampleBarcode: null,
        assignedTechnician: null,
        status: isInternal ? "ordered" : "referred_external",
        fulfilmentChannel: isInternal ? "internal_lab" : "external_lab",
        resultSummary: null,
        referenceRange: null,
        abnormalFlag: null,
        reportUrl: null,
        approvedBy: null,
        approvedAt: null,
        provenance: currentProvenance(),
      },
      ...prev,
    ]);
    setLabTestName("");
    setNotice({
      tone: "success",
      text: isInternal
        ? "Laboratory test order queued in facility internal laboratory."
        : "Facility has no internal lab; diagnostic order flagged for external laboratory referral.",
    });
  }

  function handleUpdateShareDecision(grantId: string, decision: "approved" | "rejected" | "revoked") {
    setSharingGrants((prev) =>
      prev.map((g) => (g.id === grantId ? { ...g, providerApprovalStatus: decision } : g)),
    );
    setAccessLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        patientId: patient!.id,
        actorName: user.full_name || user.email,
        actorProviderName: facilityConfig.providerName,
        action: "view_record",
        recordCategory: "full_chart",
        originProviderName: facilityConfig.providerName,
        accessType: "authorized_share",
        reason: `Origin provider set external share decision to ${decision}`,
        accessedAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    setNotice({ tone: "info", text: `External sharing grant status updated to "${decision}".` });
  }

  function handleBreakGlassSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (breakGlassReason.trim().length < 12) {
      setNotice({
        tone: "error",
        text: "Provide a detailed clinical emergency justification (minimum 12 characters).",
      });
      return;
    }
    const now = new Date();
    const expires = new Date(now.getTime() + 2 * 60 * 60 * 1000);
    setBreakGlassActive(true);
    setBreakGlassEvents((prev) => [
      {
        id: `bg-${Date.now()}`,
        patientId: patient!.id,
        patientName: patient!.fullName,
        providerId: facilityConfig.providerId,
        providerName: facilityConfig.providerName,
        clinicianName: user.full_name || user.email,
        clinicalJustification: breakGlassReason.trim(),
        grantedAt: now.toISOString(),
        expiresAt: expires.toISOString(),
        status: "active",
        reviewedByCompliance: null,
      },
      ...prev,
    ]);
    setAccessLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        patientId: patient!.id,
        actorName: user.full_name || user.email,
        actorProviderName: facilityConfig.providerName,
        action: "break_glass_access",
        recordCategory: "full_chart",
        originProviderName: "All Participating Origin Providers",
        accessType: "break_glass",
        reason: breakGlassReason.trim(),
        accessedAt: now.toISOString(),
      },
      ...prev,
    ]);
    setBreakGlassReason("");
    setNotice({
      tone: "info",
      text: "Break-glass emergency access granted for 2 hours. Full audit event dispatched to compliance.",
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/provider/patients"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#c4c5d7] bg-white text-[#434655] hover:text-[#0030a0]"
            aria-label="Back to patients"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-[#1a1c21]">{patient.fullName}</h1>
              <span className="font-mono text-xs font-semibold text-[#0030a0]">{patient.mrn}</span>
              <StatusBadge
                label={patient.accountLinkStatus === "linked" ? "VitaSave Linked" : "Walk-In"}
                tone={patient.accountLinkStatus === "linked" ? "success" : "warning"}
              />
            </div>
            <p className="text-xs text-[#434655]">
              DOB {patient.dateOfBirth} · {patient.sex} · Blood {patient.bloodGroup} · Genotype{" "}
              {patient.genotype} · Emergency Contact: {patient.emergencyContact.name} (
              {patient.emergencyContact.phone})
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowFhirPreview((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#c4c5d7] bg-white px-3.5 py-2 text-xs font-semibold text-[#0030a0] hover:bg-[#e6eeff]"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          {showFhirPreview ? "Hide HL7 FHIR R4 Bundle" : "Inspect HL7 FHIR R4 Bundle"}
        </button>
      </div>

      {/* Allergy Critical Clinical Banner */}
      {patientAllergies.length > 0 && (
        <div
          role="region"
          aria-label="Active allergy alerts"
          className="flex flex-wrap items-center gap-3 rounded-xl border border-[#ba1a1a]/30 bg-[#fdecea] px-4 py-3 text-xs text-[#7f1d1d]"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 text-[#ba1a1a]" aria-hidden="true" />
          <span className="font-semibold">Allergy Alerts:</span>
          {patientAllergies.map((a) => (
            <span
              key={a.id}
              className="rounded-full border border-[#ba1a1a]/30 bg-white px-2.5 py-0.5 font-medium"
            >
              {a.substance} ({a.severity}) — Origin: {a.provenance.originProviderName}
            </span>
          ))}
        </div>
      )}

      {notice && <InlineAlert tone={notice.tone} message={notice.text} />}

      {showFhirPreview && (
        <PanelCard
          title="HL7 FHIR R4 Interoperable Patient Bundle"
          subtitle="Structured clinical data representation preserving originating organizations and practitioners"
        >
          <pre className="max-h-80 overflow-auto rounded-lg bg-[#1a1c21] p-4 font-mono text-xs text-[#f3f3fa]">
            {JSON.stringify(fhirBundle, null, 2)}
          </pre>
        </PanelCard>
      )}

      {/* EHR Section Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#c4c5d7] pb-3">
        {(
          [
            ["timeline", "Longitudinal Timeline"],
            ["vitals_allergies", "Vitals & Allergies"],
            ["encounters", "Encounters, Notes & Amendments"],
            ["orders_rx", "Prescriptions, Labs & Docs"],
            ["sharing_audit", "Record Sharing, Audit & Break-Glass"],
          ] as Array<[EhrTab, string]>
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveTab(key)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeTab === key
                ? "bg-[#0030a0] text-white"
                : "border border-[#c4c5d7] bg-white text-[#434655] hover:text-[#1a1c21]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab 1: Longitudinal Multi-Provider Timeline */}
      {activeTab === "timeline" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <PanelCard
            className="lg:col-span-8"
            title="Consolidated Multi-Provider Clinical Timeline"
            subtitle="Displays authorized records from participating facilities while preserving originating provider ownership"
          >
            <div className="space-y-4">
              {patientEncounters.map((enc) => {
                const isOriginOwner = enc.provenance.originProviderId === facilityConfig.providerId;
                return (
                  <div
                    key={enc.id}
                    className="rounded-xl border border-[#c4c5d7] bg-[#f9f9ff] p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#1a1c21]">{enc.chiefComplaint}</p>
                        <p className="mt-0.5 text-xs text-[#434655]">
                          {formatDateTime(enc.startedAt)} · {enc.provenance.authorName} (
                          {enc.provenance.originProviderName})
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge
                          label={isOriginOwner ? "Origin Owner" : "External Read-Only"}
                          tone={isOriginOwner ? "info" : "neutral"}
                        />
                        <StatusBadge
                          label={enc.provenance.isSigned ? "Signed" : "Draft"}
                          tone={enc.provenance.isSigned ? "success" : "warning"}
                        />
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#1a1c21]">
                      {enc.clinicalNotes}
                    </p>
                    <p className="mt-2 text-xs text-[#434655]">
                      <strong>Plan:</strong> {enc.treatmentPlan}
                    </p>
                    {enc.amendments.length > 0 && (
                      <div className="mt-3 rounded-lg border border-[#f57f17]/30 bg-[#fff8e1] p-3 text-xs">
                        <p className="font-semibold text-[#92400e]">
                          Amendment History ({enc.amendments.length})
                        </p>
                        {enc.amendments.map((amd) => (
                          <p key={amd.id} className="mt-1 text-[#434655]">
                            {formatDateTime(amd.amendedAt)} by {amd.amendedBy}:{" "}
                            <em>{amd.reason}</em> — Updated plan: {amd.amendedSummary}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </PanelCard>

          <PanelCard className="lg:col-span-4" title="Active Problem List (ICD-10)">
            <div className="space-y-2.5">
              {patientDiagnoses.map((dx) => (
                <div key={dx.id} className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#0030a0]">
                      {dx.icd10Code}
                    </span>
                    <StatusBadge label={dx.verificationStatus} tone="success" />
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#1a1c21]">{dx.display}</p>
                  <p className="mt-0.5 text-xs text-[#434655]">
                    Origin: {dx.provenance.originProviderName}
                  </p>
                </div>
              ))}
            </div>
          </PanelCard>
        </div>
      )}

      {/* Tab 2: Vitals & Allergies */}
      {activeTab === "vitals_allergies" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <PanelCard title="Record Vital Signs">
            <form onSubmit={handleRecordVitals} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div>
                <label className="text-xs font-semibold text-[#434655]">Systolic (mmHg)</label>
                <input
                  type="number"
                  value={bpSys}
                  onChange={(e) => setBpSys(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#434655]">Diastolic (mmHg)</label>
                <input
                  type="number"
                  value={bpDia}
                  onChange={(e) => setBpDia(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#434655]">Pulse (bpm)</label>
                <input
                  type="number"
                  value={hr}
                  onChange={(e) => setHr(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#434655]">Temp (°C)</label>
                <input
                  type="number"
                  step="0.1"
                  value={temp}
                  onChange={(e) => setTemp(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#434655]">SpO2 (%)</label>
                <input
                  type="number"
                  value={spo2}
                  onChange={(e) => setSpo2(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-sm"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#0030a0] px-3 py-2 text-xs font-semibold text-white"
                >
                  Save Vitals
                </button>
              </div>
            </form>

            <div className="mt-5 space-y-2.5">
              {patientVitals.map((v) => (
                <div
                  key={v.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3 text-xs"
                >
                  <div className="flex items-center gap-2 font-mono text-[#1a1c21]">
                    <Activity className="h-4 w-4 text-[#0030a0]" aria-hidden="true" />
                    <span>
                      BP {v.systolicMmHg}/{v.diastolicMmHg} · HR {v.heartRateBpm} · {v.temperatureC}
                      °C · SpO2 {v.spo2Percent}%
                    </span>
                  </div>
                  <span className="text-[#434655]">{formatDateTime(v.recordedAt)}</span>
                </div>
              ))}
            </div>
          </PanelCard>

          <PanelCard title="Allergies & Reactions">
            <form onSubmit={handleAddAllergy} className="grid gap-2.5 sm:grid-cols-3">
              <input
                type="text"
                required
                placeholder="Substance (e.g. Ibuprofen)"
                value={allergySub}
                onChange={(e) => setAllergySub(e.target.value)}
                className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Reaction"
                value={allergyReact}
                onChange={(e) => setAllergyReact(e.target.value)}
                className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#0030a0] px-3 py-2 text-xs font-semibold text-white"
              >
                Add Allergy
              </button>
            </form>

            <div className="mt-5 space-y-2.5">
              {patientAllergies.map((a) => (
                <div key={a.id} className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-[#1a1c21]">{a.substance}</p>
                    <StatusBadge
                      label={a.severity}
                      tone={a.severity === "severe" ? "danger" : "warning"}
                    />
                  </div>
                  <p className="mt-1 text-xs text-[#434655]">
                    {a.reaction} · Recorded by {a.provenance.authorName} (
                    {a.provenance.originProviderName})
                  </p>
                </div>
              ))}
            </div>
          </PanelCard>
        </div>
      )}

      {/* Tab 3: Encounters, Signing & Immutable Amendments */}
      {activeTab === "encounters" && (
        <div className="space-y-6">
          <PanelCard
            title="New Clinical Consultation & Treatment Plan"
            subtitle={`Records created here belong to ${facilityConfig.providerName}`}
          >
            <form onSubmit={handleCreateEncounter} className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#1a1c21]">
                  Chief Complaint
                </label>
                <input
                  type="text"
                  required
                  value={chiefComplaint}
                  onChange={(e) => setChiefComplaint(e.target.value)}
                  placeholder="Primary presenting symptom or review reason"
                  className="mt-1 w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1a1c21]">
                  Clinical Notes
                </label>
                <textarea
                  rows={3}
                  value={clinicalNotes}
                  onChange={(e) => setClinicalNotes(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1a1c21]">
                  Treatment Plan
                </label>
                <textarea
                  rows={3}
                  value={treatmentPlan}
                  onChange={(e) => setTreatmentPlan(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1a1c21]">ICD-10 Code</label>
                <input
                  type="text"
                  value={icdCode}
                  onChange={(e) => setIcdCode(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1a1c21]">
                  Diagnosis Description
                </label>
                <input
                  type="text"
                  value={icdDisplay}
                  onChange={(e) => setIcdDisplay(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0030a0] px-4 py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Create Encounter Draft
                </button>
              </div>
            </form>
          </PanelCard>

          <PanelCard
            title="Clinical Encounters & Amendment Governance"
            subtitle="Signed records cannot be overwritten or deleted; external origin records are strictly read-only"
          >
            <div className="space-y-4">
              {patientEncounters.map((enc) => {
                const isOwner = enc.provenance.originProviderId === facilityConfig.providerId;
                return (
                  <div key={enc.id} className="rounded-xl border border-[#c4c5d7] bg-white p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-[#1a1c21]">{enc.chiefComplaint}</p>
                        <p className="text-xs text-[#434655]">
                          Origin: {enc.provenance.originProviderName} · Author:{" "}
                          {enc.provenance.authorName} · {formatDateTime(enc.startedAt)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {!isOwner && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#c4c5d7] bg-[#f3f3fa] px-2.5 py-0.5 text-xs font-semibold text-[#434655]">
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            External Record (Immutable)
                          </span>
                        )}
                        {isOwner && !enc.provenance.isSigned && (
                          <button
                            type="button"
                            onClick={() => handleSignEncounter(enc.id)}
                            className="inline-flex items-center gap-1 rounded-md bg-[#2e7d32] px-3 py-1.5 text-xs font-semibold text-white"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Sign & Lock
                          </button>
                        )}
                        {isOwner && enc.provenance.isSigned && (
                          <button
                            type="button"
                            onClick={() => setAmendingEncounterId(enc.id)}
                            className="rounded-md border border-[#0030a0] px-3 py-1.5 text-xs font-semibold text-[#0030a0]"
                          >
                            Record Amendment
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="mt-3 text-sm text-[#1a1c21]">{enc.clinicalNotes}</p>
                    <p className="mt-1.5 text-xs text-[#434655]">
                      <strong>Treatment Plan:</strong> {enc.treatmentPlan}
                    </p>

                    {amendingEncounterId === enc.id && (
                      <form
                        onSubmit={handleSubmitAmendment}
                        className="mt-4 space-y-2.5 rounded-lg border border-[#0030a0]/30 bg-[#e6eeff]/40 p-3.5"
                      >
                        <p className="text-xs font-semibold text-[#0030a0]">
                          Append Immutable Amendment (Original note remains preserved)
                        </p>
                        <input
                          type="text"
                          required
                          placeholder="Reason for amendment"
                          value={amendmentReason}
                          onChange={(e) => setAmendmentReason(e.target.value)}
                          className="w-full rounded border border-[#c4c5d7] bg-white px-3 py-1.5 text-xs"
                        />
                        <textarea
                          rows={2}
                          required
                          placeholder="Amended clinical update or clarified plan"
                          value={amendmentText}
                          onChange={(e) => setAmendmentText(e.target.value)}
                          className="w-full rounded border border-[#c4c5d7] bg-white px-3 py-1.5 text-xs"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setAmendingEncounterId(null)}
                            className="rounded border border-[#c4c5d7] bg-white px-3 py-1 text-xs"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="rounded bg-[#0030a0] px-3 py-1 text-xs font-semibold text-white"
                          >
                            Commit Amendment
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                );
              })}
            </div>
          </PanelCard>
        </div>
      )}

      {/* Tab 4: Prescriptions, Lab Orders & Documents */}
      {activeTab === "orders_rx" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <PanelCard
            title="Prescriptions"
            subtitle={
              facilityConfig.hasInternalPharmacy
                ? "Internal pharmacy enabled: routes directly to hospital dispensary"
                : "No internal pharmacy: routes via external pharmacy referral"
            }
          >
            <form onSubmit={handleOrderMedication} className="grid gap-2.5 sm:grid-cols-3">
              <input
                type="text"
                required
                placeholder="Medication name"
                value={medName}
                onChange={(e) => setMedName(e.target.value)}
                className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Dosage / Freq"
                value={`${medDosage} ${medFreq}`}
                onChange={(e) => {
                  setMedDosage(e.target.value);
                  setMedFreq("As directed");
                }}
                className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#0030a0] px-3 py-2 text-xs font-semibold text-white"
              >
                <Pill className="h-3.5 w-3.5" aria-hidden="true" />
                Prescribe
              </button>
            </form>

            <div className="mt-4 space-y-2.5">
              {patientPrescriptions.map((rx) => (
                <div key={rx.id} className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#1a1c21]">{rx.medicationName}</p>
                    <StatusBadge
                      label={`${rx.quantityDispensed}/${rx.quantityPrescribed} dispensed`}
                      tone={rx.status === "dispensed" ? "success" : "info"}
                    />
                  </div>
                  <p className="mt-1 text-xs text-[#434655]">
                    {rx.dosage}, {rx.frequency} · Channel:{" "}
                    {rx.fulfilmentChannel === "internal_pharmacy"
                      ? "Internal Pharmacy"
                      : "External Pharmacy Referral"}
                  </p>
                </div>
              ))}
            </div>
          </PanelCard>

          <PanelCard
            title="Laboratory Orders & Medical Documents"
            subtitle={
              facilityConfig.hasInternalLab
                ? "Internal lab enabled: sends orders to facility pathology unit"
                : "No internal lab: routes to VitaSave network or external lab"
            }
          >
            <form onSubmit={handleOrderLab} className="flex gap-2.5">
              <input
                type="text"
                required
                placeholder="Diagnostic test name (e.g. Malaria RDT, HbA1c)"
                value={labTestName}
                onChange={(e) => setLabTestName(e.target.value)}
                className="w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#0030a0] px-3.5 py-2 text-xs font-semibold text-white"
              >
                <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                Order Lab
              </button>
            </form>

            <div className="mt-4 space-y-2.5">
              {patientLabs.map((l) => (
                <div key={l.id} className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#1a1c21]">{l.testName}</p>
                    <StatusBadge
                      label={l.status.replace("_", " ")}
                      tone={l.status === "approved" ? "success" : "warning"}
                    />
                  </div>
                  <p className="mt-1 text-xs text-[#434655]">
                    {l.resultSummary || "Awaiting specimen processing and approval"}
                  </p>
                </div>
              ))}

              {patientDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[#c4c5d7] bg-white p-3"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-[#0030a0]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#1a1c21]">{doc.title}</p>
                      <p className="text-[11px] text-[#434655]">
                        Source: {doc.sourceLabel} · Uploaded by {doc.uploadedBy}
                      </p>
                    </div>
                  </div>
                  <StatusBadge label={doc.verificationStatus.replace("_", " ")} tone="info" />
                </div>
              ))}
            </div>
          </PanelCard>
        </div>
      )}

      {/* Tab 5: Origin-Provider Record Sharing, Audit Logs & Break-Glass */}
      {activeTab === "sharing_audit" && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <PanelCard
              title="Origin-Provider Record Sharing Permissions"
              subtitle="Patient authorization and originating-provider approval are enforced as separate requirements"
            >
              <div className="space-y-3">
                {patientGrants.map((grant) => {
                  const isOriginProvider = grant.originProviderId === facilityConfig.providerId;
                  return (
                    <div
                      key={grant.id}
                      className="rounded-xl border border-[#c4c5d7] bg-[#f9f9ff] p-4 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-[#1a1c21]">
                          {grant.originProviderName} &rarr; {grant.targetProviderName}
                        </span>
                        <StatusBadge
                          label={`Provider: ${grant.providerApprovalStatus}`}
                          tone={
                            grant.providerApprovalStatus === "approved"
                              ? "success"
                              : grant.providerApprovalStatus === "pending"
                                ? "warning"
                                : "danger"
                          }
                        />
                      </div>
                      <p className="mt-1.5 text-[#434655]">
                        <strong>Patient Consent:</strong> {grant.patientConsentStatus} ·{" "}
                        <strong>Categories:</strong> {grant.allowedCategories.join(", ")}
                      </p>
                      <p className="mt-1 text-[#434655]">
                        <strong>Expires:</strong> {formatDateTime(grant.expiresAt)}
                      </p>
                      {isOriginProvider && (
                        <div className="mt-3 flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleUpdateShareDecision(grant.id, "approved")}
                            className="rounded bg-[#2e7d32] px-2.5 py-1 font-semibold text-white"
                          >
                            Approve Share
                          </button>
                          <button
                            type="button"
                            onClick={() => handleUpdateShareDecision(grant.id, "revoked")}
                            className="rounded border border-[#ba1a1a]/40 bg-white px-2.5 py-1 font-semibold text-[#ba1a1a]"
                          >
                            Revoke Access
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </PanelCard>

            <PanelCard
              title="Controlled Emergency Break-Glass Access"
              subtitle="Requires explicit clinical justification, short restricted duration, and triggers compliance review"
            >
              <form onSubmit={handleBreakGlassSubmit} className="space-y-3">
                <div className="flex items-start gap-2.5 rounded-lg border border-[#ba1a1a]/30 bg-[#fdecea] p-3 text-xs text-[#7f1d1d]">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p>
                    Break-glass access temporarily unlocks restricted external clinical records for emergency care. Every activation is permanently logged and audited.
                  </p>
                </div>
                <textarea
                  rows={2}
                  required
                  value={breakGlassReason}
                  onChange={(e) => setBreakGlassReason(e.target.value)}
                  placeholder="Enter clinical emergency justification (e.g. Unresponsive patient presenting with acute anaphylaxis)"
                  className="w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#ba1a1a] px-4 py-2 text-xs font-semibold text-white"
                >
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Activate 2-Hour Emergency Access
                </button>
              </form>

              <div className="mt-4 space-y-2">
                {patientBreakGlass.map((bg) => (
                  <div
                    key={bg.id}
                    className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3 text-xs"
                  >
                    <p className="font-semibold text-[#1a1c21]">
                      {bg.clinicianName} ({bg.providerName})
                    </p>
                    <p className="mt-0.5 text-[#434655]">{bg.clinicalJustification}</p>
                    <p className="mt-1 text-[11px] text-[#434655]">
                      Status: {bg.status} · Expires: {formatDateTime(bg.expiresAt)}
                    </p>
                  </div>
                ))}
              </div>
            </PanelCard>
          </div>

          <PanelCard
            title="External Record Access Audit Log"
            subtitle="Every external read, sharing decision, and emergency break-glass access is recorded"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#c4c5d7] uppercase tracking-wider text-[#434655]">
                    <th className="py-2 pr-4">Timestamp</th>
                    <th className="py-2 pr-4">Actor & Facility</th>
                    <th className="py-2 pr-4">Action</th>
                    <th className="py-2 pr-4">Origin Record Scope</th>
                    <th className="py-2">Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#c4c5d7]/60">
                  {patientAccessLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="py-2.5 pr-4 text-[#434655]">
                        {formatDateTime(log.accessedAt)}
                      </td>
                      <td className="py-2.5 pr-4 font-medium text-[#1a1c21]">
                        {log.actorName} ({log.actorProviderName})
                      </td>
                      <td className="py-2.5 pr-4">
                        <StatusBadge
                          label={log.accessType.replace("_", " ")}
                          tone={log.accessType === "break_glass" ? "danger" : "info"}
                        />
                      </td>
                      <td className="py-2.5 pr-4 text-[#434655]">
                        {log.recordCategory} ({log.originProviderName})
                      </td>
                      <td className="py-2.5 text-[#434655]">{log.reason || "Standard care"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </PanelCard>
        </div>
      )}
    </div>
  );
}
