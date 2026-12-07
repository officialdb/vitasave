"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BedDouble, CalendarClock, CheckCircle2, Plus, UserCheck } from "lucide-react";

import { useProviderWorkspace } from "@/components/provider/ProviderWorkspaceContext";
import { BackendGapNotice, InlineAlert, PanelCard, StatusBadge } from "@/components/ui/Primitives";
import { formatDateTime } from "@/lib/currency";
import type { AppointmentItem } from "@/types/ehr";

export default function ProviderOperationsPage() {
  const {
    facilityConfig,
    capabilities,
    patients,
    appointments,
    setAppointments,
    admissions,
    setAdmissions,
    previewRecordsActive,
    enablePreviewRecords,
  } = useProviderWorkspace();

  const [notice, setNotice] = useState<string | null>(null);
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id || "");
  const [visitType, setVisitType] = useState<AppointmentItem["visitType"]>("walk_in");
  const [departmentName, setDepartmentName] = useState(
    facilityConfig.departments[0]?.name || "General Outpatient",
  );
  const [clinicianName, setClinicianName] = useState(
    facilityConfig.staff.find((s) => s.role === "clinician")?.fullName || "On-Duty Clinician",
  );
  const [admitWard, setAdmitWard] = useState("Medical Ward B");
  const [admitBed, setAdmitBed] = useState("BED-B14");

  function handleScheduleOrWalkIn(e: React.FormEvent) {
    e.preventDefault();
    const pat = patients.find((p) => p.id === selectedPatientId) || patients[0];
    if (!pat) return;
    const item: AppointmentItem = {
      id: `apt-${Date.now()}`,
      patientId: pat.id,
      patientName: pat.fullName,
      mrn: pat.mrn,
      visitType,
      departmentName,
      assignedClinician: clinicianName,
      scheduledTime: new Date().toISOString(),
      status: visitType === "walk_in" ? "checked_in" : "scheduled",
      careSessionToken: null,
    };
    setAppointments((prev) => [item, ...prev]);
    setNotice(
      `${visitType === "walk_in" ? "Walk-in intake registered" : "Appointment scheduled"} for ${pat.fullName}.`,
    );
  }

  function advanceAppointmentStatus(id: string, nextStatus: AppointmentItem["status"]) {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: nextStatus } : a)),
    );
    setNotice(`Queue status updated to "${nextStatus.replace("_", " ")}".`);
  }

  function handleAdmitPatient(e: React.FormEvent) {
    e.preventDefault();
    const pat = patients.find((p) => p.id === selectedPatientId) || patients[0];
    if (!pat) return;
    setAdmissions((prev) => [
      {
        id: `adm-${Date.now()}`,
        patientId: pat.id,
        patientName: pat.fullName,
        mrn: pat.mrn,
        wardName: admitWard,
        bedNumber: admitBed,
        attendingClinician: clinicianName,
        admittedAt: new Date().toISOString(),
        dischargePlannedAt: null,
        status: "admitted",
        transferNotes: null,
      },
      ...prev,
    ]);
    setNotice(`Patient ${pat.fullName} admitted to ${admitWard} (${admitBed}).`);
  }

  function handleTransferBed(admId: string) {
    setAdmissions((prev) =>
      prev.map((adm) =>
        adm.id === admId
          ? {
              ...adm,
              wardName: "High Dependency Unit",
              bedNumber: "HDU-04",
              transferNotes: `Transferred by clinical team at ${new Date().toLocaleTimeString()}`,
            }
          : adm,
      ),
    );
    setNotice("Inpatient transferred to High Dependency Unit (HDU-04).");
  }

  function handleDischarge(admId: string) {
    setAdmissions((prev) =>
      prev.map((adm) =>
        adm.id === admId
          ? {
              ...adm,
              status: "discharged",
              dischargePlannedAt: new Date().toISOString(),
            }
          : adm,
      ),
    );
    setNotice("Patient discharged and follow-up summary flagged.");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#1a1c21]">
          Hospital & Clinic Clinical Operations
        </h1>
        <p className="text-sm text-[#434655]">
          Appointments, walk-in registration, check-in queue, clinician assignment, and inpatient ward/bed management.
        </p>
      </div>

      {!previewRecordsActive && (
        <BackendGapNotice
          endpoint="/api/v1/provider/appointments, /queue, /wards, /admissions"
          requirement="Appointment check-in queues, clinician assignments, and ward/bed admission workflows require FastAPI clinical operations endpoints."
          previewActive={false}
          onEnablePreview={enablePreviewRecords}
        />
      )}

      {notice && <InlineAlert tone="success" message={notice} />}

      {/* Intake & Walk-in Registration */}
      <PanelCard
        title="Schedule Appointment or Register Walk-In"
        subtitle="Check patients into the department queue and assign an attending clinician"
      >
        <form onSubmit={handleScheduleOrWalkIn} className="grid gap-3 sm:grid-cols-5">
          <select
            value={selectedPatientId || patients[0]?.id || ""}
            onChange={(e) => setSelectedPatientId(e.target.value)}
            className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-xs"
          >
            {patients.length === 0 && <option value="">No patients loaded</option>}
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.fullName} ({p.mrn})
              </option>
            ))}
          </select>

          <select
            value={visitType}
            onChange={(e) => setVisitType(e.target.value as AppointmentItem["visitType"])}
            className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-xs"
          >
            <option value="walk_in">Walk-In Intake</option>
            <option value="scheduled">Scheduled Appointment</option>
            <option value="follow_up">Follow-Up Review</option>
          </select>

          <select
            value={departmentName}
            onChange={(e) => setDepartmentName(e.target.value)}
            className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-xs"
          >
            {facilityConfig.departments.map((d) => (
              <option key={d.id} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={clinicianName}
            onChange={(e) => setClinicianName(e.target.value)}
            placeholder="Assigned clinician"
            className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-xs"
          />

          <button
            type="submit"
            disabled={patients.length === 0}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0030a0] px-3 py-2 text-xs font-semibold text-white disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add to Queue
          </button>
        </form>
      </PanelCard>

      {/* Active Queue Table */}
      <PanelCard
        title="Outpatient Check-In & Consultation Queue"
        subtitle="Track patient progression from scheduled arrival through consultation and follow-up"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#c4c5d7] text-xs uppercase tracking-wider text-[#434655]">
                <th className="py-2 pr-4">Patient</th>
                <th className="py-2 pr-4">Visit Type</th>
                <th className="py-2 pr-4">Department & Clinician</th>
                <th className="py-2 pr-4">Scheduled</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 text-right">Workflow Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c4c5d7]/60">
              {appointments.map((apt) => (
                <tr key={apt.id}>
                  <td className="py-3 pr-4">
                    <Link
                      href={`/provider/patients/${apt.patientId}`}
                      className="font-semibold text-[#0030a0] hover:underline"
                    >
                      {apt.patientName}
                    </Link>
                    <p className="font-mono text-xs text-[#434655]">{apt.mrn}</p>
                  </td>
                  <td className="py-3 pr-4 text-xs capitalize text-[#434655]">
                    {apt.visitType.replace("_", " ")}
                  </td>
                  <td className="py-3 pr-4 text-xs">
                    <p className="font-medium text-[#1a1c21]">{apt.departmentName}</p>
                    <p className="text-[#434655]">{apt.assignedClinician}</p>
                  </td>
                  <td className="py-3 pr-4 text-xs text-[#434655]">
                    {formatDateTime(apt.scheduledTime)}
                  </td>
                  <td className="py-3 pr-4">
                    <StatusBadge
                      label={apt.status.replace("_", " ")}
                      tone={
                        apt.status === "completed"
                          ? "success"
                          : apt.status === "in_consultation"
                            ? "info"
                            : "warning"
                      }
                    />
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex flex-wrap justify-end gap-1.5">
                      {apt.status === "scheduled" && (
                        <button
                          type="button"
                          onClick={() => advanceAppointmentStatus(apt.id, "checked_in")}
                          className="inline-flex items-center gap-1 rounded border border-[#0030a0]/30 bg-[#e6eeff] px-2.5 py-1 text-xs font-semibold text-[#0030a0]"
                        >
                          <UserCheck className="h-3 w-3" aria-hidden="true" />
                          Check In
                        </button>
                      )}
                      {(apt.status === "checked_in" || apt.status === "triage_queue") && (
                        <button
                          type="button"
                          onClick={() => advanceAppointmentStatus(apt.id, "in_consultation")}
                          className="inline-flex items-center gap-1 rounded bg-[#0030a0] px-2.5 py-1 text-xs font-semibold text-white"
                        >
                          <CalendarClock className="h-3 w-3" aria-hidden="true" />
                          Start Consult
                        </button>
                      )}
                      {apt.status === "in_consultation" && (
                        <button
                          type="button"
                          onClick={() => advanceAppointmentStatus(apt.id, "completed")}
                          className="inline-flex items-center gap-1 rounded bg-[#2e7d32] px-2.5 py-1 text-xs font-semibold text-white"
                        >
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          Complete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PanelCard>

      {/* Ward, Bed & Admission Management (shown when hospital has inpatient capability) */}
      {capabilities.showInpatientWards && (
        <PanelCard
          title="Inpatient Ward, Bed & Admission Management"
          subtitle="Manage admissions, intra-hospital ward transfers, and discharges"
        >
          <form onSubmit={handleAdmitPatient} className="mb-4 grid gap-3 sm:grid-cols-4">
            <select
              value={selectedPatientId || patients[0]?.id || ""}
              onChange={(e) => setSelectedPatientId(e.target.value)}
              className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-xs"
            >
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.fullName}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={admitWard}
              onChange={(e) => setAdmitWard(e.target.value)}
              placeholder="Ward name"
              className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={admitBed}
              onChange={(e) => setAdmitBed(e.target.value)}
              placeholder="Bed code"
              className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
            />
            <button
              type="submit"
              disabled={patients.length === 0}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0030a0] px-3 py-2 text-xs font-semibold text-white"
            >
              <BedDouble className="h-3.5 w-3.5" aria-hidden="true" />
              Admit Patient
            </button>
          </form>

          <div className="space-y-3">
            {admissions.map((adm) => (
              <div
                key={adm.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#c4c5d7] bg-[#f9f9ff] p-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-[#1a1c21]">{adm.patientName}</p>
                    <span className="font-mono text-xs text-[#0030a0]">
                      {adm.wardName} · {adm.bedNumber}
                    </span>
                    <StatusBadge
                      label={adm.status}
                      tone={adm.status === "admitted" ? "info" : "success"}
                    />
                  </div>
                  <p className="mt-1 text-xs text-[#434655]">
                    Attending: {adm.attendingClinician} · Admitted {formatDateTime(adm.admittedAt)}
                    {adm.transferNotes ? ` · ${adm.transferNotes}` : ""}
                  </p>
                </div>
                {adm.status === "admitted" && (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleTransferBed(adm.id)}
                      className="rounded-md border border-[#c4c5d7] bg-white px-3 py-1.5 text-xs font-semibold text-[#1a1c21]"
                    >
                      Transfer Bed
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDischarge(adm.id)}
                      className="rounded-md bg-[#2e7d32] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Discharge
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </PanelCard>
      )}
    </div>
  );
}
