"use client";

import React from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BedDouble,
  CalendarClock,
  FlaskConical,
  Pill,
  Receipt,
  Share2,
  ShieldAlert,
  Users,
} from "lucide-react";

import { useProviderWorkspace } from "@/components/provider/ProviderWorkspaceContext";
import { BackendGapNotice, PanelCard, StatusBadge } from "@/components/ui/Primitives";
import { formatCurrencyCents, formatDateTime } from "@/lib/currency";
import { getProviderTypeLabel } from "@/lib/rbac";

export default function ProviderDashboardPage() {
  const {
    facilityConfig,
    capabilities,
    previewRecordsActive,
    enablePreviewRecords,
    patients,
    appointments,
    admissions,
    labOrders,
    prescriptions,
    referrals,
    allocations,
    networkProviders,
    sharingGrants,
  } = useProviderWorkspace();

  const pendingLabCount = labOrders.filter((l) => l.status !== "approved").length;
  const pendingRxCount = prescriptions.filter(
    (p) => p.status === "ordered" || p.status === "partially_dispensed",
  ).length;
  const pendingShares = sharingGrants.filter((g) => g.providerApprovalStatus === "pending").length;

  return (
    <div className="space-y-6">
      {!previewRecordsActive && (
        <BackendGapNotice
          endpoint="/api/v1/provider/profile & /api/v1/ehr/*"
          requirement="The FastAPI backend currently serves patient auth, directory search (/api/v1/providers), care sessions, claims, referrals, and admin endpoints. Multi-tenant HMS/EHR clinical tables and provider staff endpoints must be added to FastAPI for live persistence."
          previewActive={false}
          onEnablePreview={enablePreviewRecords}
        />
      )}

      {/* Contextual Summary Cards adapted to facility configuration */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-[#c4c5d7] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#434655]">
              Registered Patients
            </span>
            <Users className="h-4 w-4 text-[#0030a0]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#1a1c21]">{patients.length}</p>
          <p className="mt-1 text-xs text-[#434655]">
            {patients.filter((p) => p.accountLinkStatus === "linked").length} linked to VitaSave app
          </p>
        </div>

        {capabilities.showHospitalOperations && (
          <div className="rounded-xl border border-[#c4c5d7] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#434655]">
                Today&apos;s Intake & Queue
              </span>
              <CalendarClock className="h-4 w-4 text-[#0030a0]" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#1a1c21]">{appointments.length}</p>
            <p className="mt-1 text-xs text-[#434655]">
              {appointments.filter((a) => a.status === "triage_queue").length} waiting for clinician
            </p>
          </div>
        )}

        {capabilities.showLaboratory && (
          <div className="rounded-xl border border-[#c4c5d7] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#434655]">
                {facilityConfig.providerType === "hospital"
                  ? "Internal Lab Queue"
                  : "Lab Worklist"}
              </span>
              <FlaskConical className="h-4 w-4 text-[#0030a0]" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#1a1c21]">{pendingLabCount}</p>
            <p className="mt-1 text-xs text-[#434655]">
              {labOrders.length} total diagnostic orders tracked
            </p>
          </div>
        )}

        {capabilities.showPharmacy && (
          <div className="rounded-xl border border-[#c4c5d7] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#434655]">
                {facilityConfig.providerType === "hospital"
                  ? "Internal Pharmacy Rx"
                  : "Prescription Queue"}
              </span>
              <Pill className="h-4 w-4 text-[#0030a0]" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#1a1c21]">{pendingRxCount}</p>
            <p className="mt-1 text-xs text-[#434655]">
              Awaiting dispensing or partial completion
            </p>
          </div>
        )}

        {capabilities.showInpatientWards && (
          <div className="rounded-xl border border-[#c4c5d7] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#434655]">
                Active Admissions
              </span>
              <BedDouble className="h-4 w-4 text-[#0030a0]" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#1a1c21]">
              {admissions.filter((a) => a.status === "admitted").length}
            </p>
            <p className="mt-1 text-xs text-[#434655]">Ward beds occupied across branches</p>
          </div>
        )}

        <div className="rounded-xl border border-[#c4c5d7] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#434655]">
              Active Care Allocations
            </span>
            <Receipt className="h-4 w-4 text-[#2e7d32]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#1a1c21]">{allocations.length}</p>
          <p className="mt-1 text-xs text-[#434655]">
            {allocations[0]
              ? `${formatCurrencyCents(allocations[0].remainingCents)} remaining on ${allocations[0].tokenCode}`
              : "Validate patient VS-XXXX session token in Billing"}
          </p>
        </div>
      </div>

      {/* Main Contextual Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <PanelCard
          className="lg:col-span-7"
          title="Facility Configuration & Active Capabilities"
          subtitle={`Configured as ${getProviderTypeLabel(facilityConfig.providerType)} (${facilityConfig.ownershipModel.replace("_", " ")})`}
          actions={
            capabilities.showFacilityConfig ? (
              <Link
                href="/provider/facility"
                className="inline-flex items-center gap-1 rounded-md border border-[#c4c5d7] px-3 py-1.5 text-xs font-semibold text-[#0030a0] hover:bg-[#e6eeff]"
              >
                Manage Facility
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ) : null
          }
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3">
              <p className="text-xs font-medium text-[#434655]">Internal Laboratory</p>
              <div className="mt-1.5">
                <StatusBadge
                  label={facilityConfig.hasInternalLab ? "Enabled Internally" : "External Referral"}
                  tone={facilityConfig.hasInternalLab ? "success" : "neutral"}
                />
              </div>
            </div>
            <div className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3">
              <p className="text-xs font-medium text-[#434655]">Internal Pharmacy</p>
              <div className="mt-1.5">
                <StatusBadge
                  label={
                    facilityConfig.hasInternalPharmacy ? "Enabled Internally" : "External Referral"
                  }
                  tone={facilityConfig.hasInternalPharmacy ? "success" : "neutral"}
                />
              </div>
            </div>
            <div className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3">
              <p className="text-xs font-medium text-[#434655]">Inpatient Wards</p>
              <div className="mt-1.5">
                <StatusBadge
                  label={facilityConfig.hasInpatientBeds ? "Active Wards" : "Outpatient Only"}
                  tone={facilityConfig.hasInpatientBeds ? "info" : "neutral"}
                />
              </div>
            </div>
          </div>

          <div className="mt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#434655]">
              Internal Departments & Units ({facilityConfig.departments.length})
            </h3>
            <div className="mt-2 divide-y divide-[#c4c5d7]/60 rounded-lg border border-[#c4c5d7]">
              {facilityConfig.departments.map((dept) => (
                <div
                  key={dept.id}
                  className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#1a1c21]">{dept.name}</p>
                    <p className="text-xs text-[#434655]">Head: {dept.headOfUnit}</p>
                  </div>
                  <StatusBadge label="Shared Org Tenant" tone="info" />
                </div>
              ))}
            </div>
          </div>
        </PanelCard>

        <PanelCard
          className="lg:col-span-5"
          title="Governance, Sharing & Referrals"
          subtitle="Origin-provider permissions and network coordination"
          actions={
            <Link
              href="/provider/referrals"
              className="inline-flex items-center gap-1 rounded-md border border-[#c4c5d7] px-3 py-1.5 text-xs font-semibold text-[#0030a0] hover:bg-[#e6eeff]"
            >
              Open Referrals
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        >
          <div className="space-y-3">
            <div className="flex items-start gap-3 rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3.5">
              <Share2 className="mt-0.5 h-4 w-4 text-[#0030a0]" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-semibold text-[#1a1c21]">
                  {pendingShares} Pending External Record Share Request
                  {pendingShares === 1 ? "" : "s"}
                </p>
                <p className="mt-0.5 text-xs text-[#434655]">
                  External sharing requires origin-provider approval and explicit patient authorization.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3.5">
              <ShieldAlert className="mt-0.5 h-4 w-4 text-[#b45309]" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-semibold text-[#1a1c21]">
                  Active Referrals ({referrals.length})
                </p>
                <p className="mt-0.5 text-xs text-[#434655]">
                  {referrals.filter((r) => r.referralCategory === "vitasave_network").length} VitaSave
                  network referrals,{" "}
                  {referrals.filter((r) => r.referralCategory === "external_provider").length}{" "}
                  external non-VitaSave referrals.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-[#c4c5d7] bg-white p-3.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#434655]">
                  Live FastAPI Provider Directory
                </p>
                <Activity className="h-3.5 w-3.5 text-[#2e7d32]" aria-hidden="true" />
              </div>
              {networkProviders.length > 0 ? (
                <ul className="mt-2 space-y-1.5 text-xs text-[#434655]">
                  {networkProviders.slice(0, 4).map((np) => (
                    <li key={np.id} className="flex items-center justify-between">
                      <span className="font-medium text-[#1a1c21]">{np.name}</span>
                      <span>
                        {np.category} · {np.city || "Nigeria"}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs text-[#434655]">
                  Connect FastAPI at <code className="font-mono">/api/v1/providers</code> to load live directory records.
                </p>
              )}
            </div>
          </div>
        </PanelCard>
      </div>

      {/* Quick Patient & Operations Feed */}
      <PanelCard
        title="Recent Clinical Activity & Appointments"
        subtitle="Click any patient to open their full HL7 FHIR R4 longitudinal EHR"
      >
        {appointments.length === 0 ? (
          <p className="text-sm text-[#434655]">
            No active appointments loaded. Enable Development Preview or connect FastAPI provider endpoints.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#c4c5d7] text-xs uppercase tracking-wider text-[#434655]">
                  <th className="py-2.5 pr-4">Patient</th>
                  <th className="py-2.5 pr-4">MRN</th>
                  <th className="py-2.5 pr-4">Department</th>
                  <th className="py-2.5 pr-4">Clinician</th>
                  <th className="py-2.5 pr-4">Time</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c4c5d7]/60">
                {appointments.map((apt) => (
                  <tr key={apt.id}>
                    <td className="py-3 pr-4 font-medium text-[#1a1c21]">{apt.patientName}</td>
                    <td className="py-3 pr-4 font-mono text-xs text-[#434655]">{apt.mrn}</td>
                    <td className="py-3 pr-4 text-[#434655]">{apt.departmentName}</td>
                    <td className="py-3 pr-4 text-[#434655]">{apt.assignedClinician}</td>
                    <td className="py-3 pr-4 text-xs text-[#434655]">
                      {formatDateTime(apt.scheduledTime)}
                    </td>
                    <td className="py-3 pr-4">
                      <StatusBadge
                        label={apt.status.replace("_", " ")}
                        tone={
                          apt.status === "completed"
                            ? "success"
                            : apt.status === "triage_queue"
                              ? "warning"
                              : "info"
                        }
                      />
                    </td>
                    <td className="py-3 text-right">
                      <Link
                        href={`/provider/patients/${apt.patientId}`}
                        className="text-xs font-semibold text-[#0030a0] hover:underline"
                      >
                        Open Chart
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </PanelCard>
    </div>
  );
}
