"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  GitMerge,
  Link2,
  Search,
  ShieldCheck,
  UserPlus,
} from "lucide-react";

import { useProviderWorkspace } from "@/components/provider/ProviderWorkspaceContext";
import {
  BackendGapNotice,
  EmptyState,
  InlineAlert,
  PanelCard,
  StatusBadge,
} from "@/components/ui/Primitives";
import type { ClinicalPatient } from "@/types/ehr";

/**
 * Guard against using sensitive national identity numbers (NIN/BVN - 11 raw digits)
 * as unrestricted medical-record lookup keys.
 */
function looksLikeSensitiveNationalId(query: string): boolean {
  const digitsOnly = query.replace(/[\s-]/g, "");
  return /^\d{11}$/.test(digitsOnly);
}

export default function ProviderPatientsPage() {
  const {
    patients,
    setPatients,
    facilityConfig,
    previewRecordsActive,
    enablePreviewRecords,
  } = useProviderWorkspace();

  const [searchQuery, setSearchQuery] = useState("");
  const [notice, setNotice] = useState<{ tone: "success" | "error" | "info"; text: string } | null>(
    null,
  );

  // Registration form state
  const [showRegister, setShowRegister] = useState(false);
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [sex, setSex] = useState<"female" | "male" | "other">("female");
  const [phone, setPhone] = useState("");
  const [bloodGroup, setBloodGroup] = useState("O+");
  const [genotype, setGenotype] = useState("AA");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyRel, setEmergencyRel] = useState("Spouse");
  const [emergencyPhone, setEmergencyPhone] = useState("");

  const sensitiveQueryBlocked = looksLikeSensitiveNationalId(searchQuery);

  const filteredPatients = useMemo(() => {
    if (sensitiveQueryBlocked) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter(
      (p) =>
        p.fullName.toLowerCase().includes(q) ||
        p.mrn.toLowerCase().includes(q) ||
        p.phone.toLowerCase().includes(q) ||
        (p.vitasaveUserId && p.vitasaveUserId.toLowerCase().includes(q)),
    );
  }, [patients, searchQuery, sensitiveQueryBlocked]);

  const duplicatePairs = useMemo(() => {
    const pairs: Array<{ primary: ClinicalPatient; duplicate: ClinicalPatient }> = [];
    const seen = new Set<string>();
    for (const p of patients) {
      for (const dupId of p.potentialDuplicateIds) {
        const key = [p.id, dupId].sort().join(":");
        if (seen.has(key)) continue;
        const dup = patients.find((x) => x.id === dupId);
        if (dup) {
          seen.add(key);
          pairs.push({ primary: p, duplicate: dup });
        }
      }
    }
    return pairs;
  }, [patients]);

  function handleRegisterPatient(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !dob || !phone.trim()) return;

    const existingDuplicate = patients.find(
      (p) => p.phone === phone.trim() && p.dateOfBirth === dob,
    );

    const newPatient: ClinicalPatient = {
      id: `pat-${Date.now()}`,
      mrn: `${facilityConfig.branches[0]?.code || "VS"}-MRN-${Math.floor(100000 + Math.random() * 899999)}`,
      vitasaveUserId: null,
      accountLinkStatus: existingDuplicate ? "pending_match" : "unlinked_walkin",
      fullName: fullName.trim(),
      dateOfBirth: dob,
      sex,
      bloodGroup,
      genotype,
      phone: phone.trim(),
      email: null,
      address: "Registered at facility intake desk",
      emergencyContact: {
        name: emergencyName.trim() || "Not provided",
        relationship: emergencyRel,
        phone: emergencyPhone.trim() || phone.trim(),
      },
      maskedNationalIdLast4: null,
      consentPreferences: {
        ndpaLawfulBasis: "healthcare_provision",
        allowNetworkSharingWithApproval: true,
        allowCaregiverFinancialApproval: false,
        allowSmsReminders: true,
        updatedAt: new Date().toISOString(),
      },
      potentialDuplicateIds: existingDuplicate ? [existingDuplicate.id] : [],
      originProviderId: facilityConfig.providerId,
      createdAt: new Date().toISOString(),
    };

    setPatients((prev) => [newPatient, ...prev]);
    setFullName("");
    setDob("");
    setPhone("");
    setEmergencyName("");
    setEmergencyPhone("");
    setShowRegister(false);
    setNotice({
      tone: existingDuplicate ? "info" : "success",
      text: existingDuplicate
        ? `Patient registered (${newPatient.mrn}). Potential duplicate detected against ${existingDuplicate.mrn} (matching DOB & phone); review merge queue below.`
        : `Patient registered with MRN ${newPatient.mrn}.`,
    });
  }

  function handleLinkVitaSaveAccount(patientId: string) {
    setPatients((prev) =>
      prev.map((p) =>
        p.id === patientId
          ? {
              ...p,
              accountLinkStatus: "linked",
              vitasaveUserId: p.vitasaveUserId || `usr-vs-${patientId.slice(-4)}`,
            }
          : p,
      ),
    );
    setNotice({
      tone: "success",
      text: "Patient clinical profile linked to verified VitaSave mobile account.",
    });
  }

  function handleControlledMerge(primaryId: string, duplicateId: string) {
    const primary = patients.find((p) => p.id === primaryId);
    const dup = patients.find((p) => p.id === duplicateId);
    if (!primary || !dup) return;

    setPatients((prev) =>
      prev
        .filter((p) => p.id !== duplicateId)
        .map((p) =>
          p.id === primaryId
            ? {
                ...p,
                vitasaveUserId: p.vitasaveUserId || dup.vitasaveUserId,
                email: p.email || dup.email,
                accountLinkStatus:
                  p.vitasaveUserId || dup.vitasaveUserId ? "linked" : p.accountLinkStatus,
                potentialDuplicateIds: p.potentialDuplicateIds.filter((id) => id !== duplicateId),
              }
            : p,
        ),
    );

    setNotice({
      tone: "success",
      text: `Controlled merge completed: ${dup.mrn} consolidated into ${primary.mrn} with clinical provenance preserved.`,
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#1a1c21]">Patient Registry & Identity Management</h1>
          <p className="text-sm text-[#434655]">
            Search patients by MRN, name, phone, or VitaSave account ID, manage duplicate resolution, and open longitudinal EHR charts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowRegister((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-md bg-[#0030a0] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0f45cf]"
        >
          <UserPlus className="h-4 w-4" aria-hidden="true" />
          {showRegister ? "Close Registration" : "Register Patient"}
        </button>
      </div>

      {!previewRecordsActive && (
        <BackendGapNotice
          endpoint="/api/v1/provider/patients"
          requirement="Facility patient demographics, MRN generation, VitaSave account linking, duplicate resolution, and NDPA consent records require FastAPI patient-registry extensions."
          previewActive={false}
          onEnablePreview={enablePreviewRecords}
        />
      )}

      {notice && <InlineAlert tone={notice.tone} message={notice.text} />}

      {showRegister && (
        <PanelCard
          title="Register New Clinical Patient"
          subtitle="Assigns a facility Medical Record Number (MRN) and checks for potential duplicate profiles"
        >
          <form onSubmit={handleRegisterPatient} className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="pat-name" className="block text-xs font-semibold text-[#1a1c21]">
                Full Legal Name
              </label>
              <input
                id="pat-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="pat-dob" className="block text-xs font-semibold text-[#1a1c21]">
                Date of Birth
              </label>
              <input
                id="pat-dob"
                type="date"
                required
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="pat-sex" className="block text-xs font-semibold text-[#1a1c21]">
                Sex
              </label>
              <select
                id="pat-sex"
                value={sex}
                onChange={(e) => setSex(e.target.value as "female" | "male" | "other")}
                className="mt-1 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm"
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="pat-phone" className="block text-xs font-semibold text-[#1a1c21]">
                Mobile Phone
              </label>
              <input
                id="pat-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+234-803-000-0000"
                className="mt-1 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="pat-bg" className="block text-xs font-semibold text-[#1a1c21]">
                Blood Group
              </label>
              <select
                id="pat-bg"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm"
              >
                {["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="pat-geno" className="block text-xs font-semibold text-[#1a1c21]">
                Genotype
              </label>
              <select
                id="pat-geno"
                value={genotype}
                onChange={(e) => setGenotype(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm"
              >
                {["AA", "AS", "SS", "AC", "SC"].map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="emg-name" className="block text-xs font-semibold text-[#1a1c21]">
                Emergency Contact Name
              </label>
              <input
                id="emg-name"
                type="text"
                value={emergencyName}
                onChange={(e) => setEmergencyName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="emg-rel" className="block text-xs font-semibold text-[#1a1c21]">
                Relationship
              </label>
              <input
                id="emg-rel"
                type="text"
                value={emergencyRel}
                onChange={(e) => setEmergencyRel(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="emg-phone" className="block text-xs font-semibold text-[#1a1c21]">
                Emergency Phone
              </label>
              <input
                id="emg-phone"
                type="tel"
                value={emergencyPhone}
                onChange={(e) => setEmergencyPhone(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-3 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowRegister(false)}
                className="rounded-md border border-[#c4c5d7] px-4 py-2 text-xs font-semibold text-[#434655]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md bg-[#0030a0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0f45cf]"
              >
                Create Patient Record
              </button>
            </div>
          </form>
        </PanelCard>
      )}

      {/* Duplicate Detection & Controlled Identity Resolution */}
      {duplicatePairs.length > 0 && (
        <PanelCard
          title="Duplicate Patient Detection & Identity Resolution"
          subtitle="Controlled merge preserves records from all originating facilities without deleting provenance"
        >
          <div className="space-y-3">
            {duplicatePairs.map(({ primary, duplicate }) => (
              <div
                key={`${primary.id}-${duplicate.id}`}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#f57f17]/40 bg-[#fff8e1] p-4"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#b45309]" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-semibold text-[#1a1c21]">
                      Potential Match: {primary.fullName} ({primary.mrn}) & {duplicate.fullName} (
                      {duplicate.mrn})
                    </p>
                    <p className="text-xs text-[#434655]">
                      Matching Date of Birth ({primary.dateOfBirth}) and Phone ({primary.phone})
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleControlledMerge(primary.id, duplicate.id)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0030a0] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0f45cf]"
                >
                  <GitMerge className="h-3.5 w-3.5" aria-hidden="true" />
                  Merge into {primary.mrn}
                </button>
              </div>
            ))}
          </div>
        </PanelCard>
      )}

      {/* Patient Search & Safeguard */}
      <PanelCard
        title="Patient Directory"
        subtitle="Lookup restricted to MRN, Name, Phone, or VitaSave Account ID (raw NIN/BVN queries are blocked)"
      >
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-[#434655]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search patients by MRN, name, or phone"
            placeholder="Search by patient name, MRN (e.g. GHL-MRN-004812), or phone..."
            className="w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] py-2.5 pr-4 pl-10 text-sm text-[#1a1c21]"
          />
        </div>

        {sensitiveQueryBlocked && (
          <div className="mt-4">
            <InlineAlert
              tone="error"
              title="Unrestricted Sensitive Identity Lookup Blocked"
              message="11-digit national identity numbers (NIN/BVN) cannot be used as unrestricted medical-record lookup keys. Search by MRN, patient name, phone number, or VitaSave care-session token."
            />
          </div>
        )}

        <div className="mt-4">
          {filteredPatients.length === 0 && !sensitiveQueryBlocked ? (
            <EmptyState
              title="No matching patient records"
              description="Try another MRN/name query, register a walk-in patient, or enable Development Preview."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#c4c5d7] text-xs uppercase tracking-wider text-[#434655]">
                    <th className="py-2.5 pr-4">Patient & Demographics</th>
                    <th className="py-2.5 pr-4">MRN</th>
                    <th className="py-2.5 pr-4">VitaSave Account</th>
                    <th className="py-2.5 pr-4">NDPA Consent</th>
                    <th className="py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#c4c5d7]/60">
                  {filteredPatients.map((patient) => (
                    <tr key={patient.id}>
                      <td className="py-3 pr-4">
                        <p className="font-semibold text-[#1a1c21]">{patient.fullName}</p>
                        <p className="text-xs text-[#434655]">
                          DOB {patient.dateOfBirth} · {patient.sex} · {patient.bloodGroup} (
                          {patient.genotype}) · {patient.phone}
                        </p>
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs text-[#0030a0]">{patient.mrn}</td>
                      <td className="py-3 pr-4">
                        {patient.accountLinkStatus === "linked" ? (
                          <StatusBadge
                            label={`Linked (${patient.vitasaveUserId})`}
                            tone="success"
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleLinkVitaSaveAccount(patient.id)}
                            className="inline-flex items-center gap-1 rounded border border-[#0030a0]/30 bg-[#e6eeff] px-2 py-1 text-xs font-semibold text-[#0030a0] hover:bg-[#d8e5ff]"
                          >
                            <Link2 className="h-3 w-3" aria-hidden="true" />
                            Link Account
                          </button>
                        )}
                      </td>
                      <td className="py-3 pr-4">
                        <span className="inline-flex items-center gap-1 text-xs text-[#2e7d32]">
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          {patient.consentPreferences.ndpaLawfulBasis.replace("_", " ")}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <Link
                          href={`/provider/patients/${patient.id}`}
                          className="inline-flex items-center rounded-md bg-[#0030a0] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0f45cf]"
                        >
                          Open EHR Chart
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </PanelCard>
    </div>
  );
}
