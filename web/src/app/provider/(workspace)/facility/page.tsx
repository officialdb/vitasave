"use client";

import React, { useState } from "react";
import { Building2, Plus, Stethoscope, Users } from "lucide-react";

import { useProviderWorkspace } from "@/components/provider/ProviderWorkspaceContext";
import { BackendGapNotice, InlineAlert, PanelCard, StatusBadge } from "@/components/ui/Primitives";
import { formatCurrencyCents } from "@/lib/currency";
import type { ProviderType, StaffRole } from "@/types/ehr";

export default function FacilityConfigurationPage() {
  const {
    facilityConfig,
    updateFacilityConfig,
    isPreviewMode,
    previewRecordsActive,
    enablePreviewRecords,
  } = useProviderWorkspace();

  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [branchName, setBranchName] = useState("");
  const [branchAddress, setBranchAddress] = useState("");
  const [branchCity, setBranchCity] = useState("Lagos");
  const [deptName, setDeptName] = useState("");
  const [deptHead, setDeptHead] = useState("");
  const [staffName, setStaffName] = useState("");
  const [staffEmail, setStaffEmail] = useState("");
  const [staffRole, setStaffRole] = useState<StaffRole>("clinician");
  const [staffLicense, setStaffLicense] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [servicePriceNaira, setServicePriceNaira] = useState("10000");

  function notifySaved(msg: string) {
    setSavedNotice(
      isPreviewMode
        ? `${msg} (Development Preview state updated; requires FastAPI /api/v1/provider/* for database persistence.)`
        : msg,
    );
  }

  function handleAddBranch(e: React.FormEvent) {
    e.preventDefault();
    if (!branchName.trim()) return;
    const newBranch = {
      id: `br-${Date.now()}`,
      providerId: facilityConfig.providerId,
      name: branchName.trim(),
      code: `BR-${facilityConfig.branches.length + 1}`,
      address: branchAddress.trim() || "Address pending",
      city: branchCity.trim() || "Lagos",
      state: "Lagos",
      phone: "+234-700-000-0000",
      operatingHours: "Mon-Sat 08:00-18:00",
      isPrimary: false,
      isActive: true,
    };
    updateFacilityConfig({ branches: [...facilityConfig.branches, newBranch] });
    setBranchName("");
    setBranchAddress("");
    notifySaved(`Branch "${newBranch.name}" added to ${facilityConfig.providerName}`);
  }

  function handleAddDepartment(e: React.FormEvent) {
    e.preventDefault();
    if (!deptName.trim()) return;
    const newDept = {
      id: `dept-${Date.now()}`,
      providerId: facilityConfig.providerId,
      branchId: facilityConfig.branches[0]?.id || "br-1",
      name: deptName.trim(),
      unitType: "general_outpatient" as const,
      operatesInternally: true,
      headOfUnit: deptHead.trim() || "Unassigned",
      isActive: true,
    };
    updateFacilityConfig({ departments: [...facilityConfig.departments, newDept] });
    setDeptName("");
    setDeptHead("");
    notifySaved(`Internal department "${newDept.name}" configured under parent provider permissions`);
  }

  function handleAddStaff(e: React.FormEvent) {
    e.preventDefault();
    if (!staffName.trim() || !staffEmail.trim()) return;
    const newMember = {
      id: `stf-${Date.now()}`,
      providerId: facilityConfig.providerId,
      branchId: facilityConfig.branches[0]?.id || "br-1",
      departmentId: facilityConfig.departments[0]?.id || "dept-1",
      fullName: staffName.trim(),
      email: staffEmail.trim(),
      role: staffRole,
      regulatoryBody:
        staffRole === "clinician"
          ? ("MDCN" as const)
          : staffRole === "nurse"
            ? ("NMCN" as const)
            : staffRole === "pharmacist"
              ? ("PCN" as const)
              : staffRole === "lab_technician"
                ? ("MLSCN" as const)
                : ("Admin" as const),
      licenseNumber: staffLicense.trim() || "PENDING-VERIFY",
      credentialStatus: staffLicense.trim() ? ("verified" as const) : ("pending" as const),
      isActive: true,
    };
    updateFacilityConfig({ staff: [...facilityConfig.staff, newMember] });
    setStaffName("");
    setStaffEmail("");
    setStaffLicense("");
    notifySaved(`Staff credential profile created for ${newMember.fullName}`);
  }

  function handleAddService(e: React.FormEvent) {
    e.preventDefault();
    if (!serviceName.trim()) return;
    const naira = Number(servicePriceNaira);
    const cents = Number.isFinite(naira) && naira >= 0 ? Math.round(naira * 100) : 0;
    const newService = {
      id: `srv-${Date.now()}`,
      providerId: facilityConfig.providerId,
      code: `SRV-${facilityConfig.services.length + 101}`,
      name: serviceName.trim(),
      category: "consultation" as const,
      departmentName: facilityConfig.departments[0]?.name || "General Practice",
      unitPriceCents: cents,
      currencyCode: "NGN",
      vitasaveEligible: true,
      isActive: true,
    };
    updateFacilityConfig({ services: [...facilityConfig.services, newService] });
    setServiceName("");
    notifySaved(`Service "${newService.name}" added to facility catalogue`);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#1a1c21]">
            Provider, Facility & Staff Configuration
          </h1>
          <p className="text-sm text-[#434655]">
            Configure provider type, internal capabilities (laboratory, pharmacy, wards), branches, departments, staff credentials, and service pricing.
          </p>
        </div>
      </div>

      {!previewRecordsActive && (
        <BackendGapNotice
          endpoint="/api/v1/provider/profile, /branches, /departments, /staff, /services"
          requirement="Facility hierarchy, internal capability flags, staff regulatory credentials, and itemized service pricing require FastAPI provider self-service extensions."
          previewActive={false}
          onEnablePreview={enablePreviewRecords}
        />
      )}

      {savedNotice && <InlineAlert tone="success" message={savedNotice} />}

      {/* Provider Profile & Service Capability Toggles */}
      <PanelCard
        title="Organization Profile & Configurable Capabilities"
        subtitle="Internal departments operate within this provider's organization and permissions without spawning separate provider tenants."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="prov-type" className="block text-xs font-semibold text-[#1a1c21]">
              Provider Type
            </label>
            <select
              id="prov-type"
              value={facilityConfig.providerType}
              onChange={(e) => {
                const nextType = e.target.value as ProviderType;
                updateFacilityConfig({
                  providerType: nextType,
                  hasInternalLab:
                    nextType === "laboratory" ? true : nextType === "pharmacy" ? false : facilityConfig.hasInternalLab,
                  hasInternalPharmacy:
                    nextType === "pharmacy" ? true : nextType === "laboratory" ? false : facilityConfig.hasInternalPharmacy,
                  hasInpatientBeds: nextType === "hospital" ? facilityConfig.hasInpatientBeds : false,
                });
                notifySaved(`Provider type configured as ${nextType}`);
              }}
              className="mt-1.5 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm text-[#1a1c21]"
            >
              <option value="hospital">Hospital (Multi-department)</option>
              <option value="clinic">Clinic / Specialist Practice</option>
              <option value="laboratory">Independent Diagnostic Laboratory</option>
              <option value="pharmacy">Independent Pharmacy</option>
            </select>
          </div>

          <div>
            <label htmlFor="prov-hours" className="block text-xs font-semibold text-[#1a1c21]">
              Operating Hours Summary
            </label>
            <input
              id="prov-hours"
              type="text"
              value={facilityConfig.operatingHoursSummary}
              onChange={(e) => updateFacilityConfig({ operatingHoursSummary: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-sm text-[#1a1c21]"
            />
          </div>
        </div>

        {(facilityConfig.providerType === "hospital" || facilityConfig.providerType === "clinic") && (
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#c4c5d7] bg-[#f9f9ff] p-4">
              <input
                type="checkbox"
                checked={facilityConfig.hasInternalLab}
                onChange={(e) => {
                  updateFacilityConfig({ hasInternalLab: e.target.checked });
                  notifySaved(
                    e.target.checked
                      ? "Internal Laboratory enabled inside facility menu"
                      : "Internal Laboratory disabled; lab orders will use external referrals",
                  );
                }}
                className="mt-1 h-4 w-4 accent-[#0030a0]"
              />
              <div>
                <p className="text-sm font-semibold text-[#1a1c21]">Has Internal Laboratory</p>
                <p className="mt-0.5 text-xs text-[#434655]">
                  When unchecked, lab orders route through the Provider Referral Network.
                </p>
              </div>
            </label>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#c4c5d7] bg-[#f9f9ff] p-4">
              <input
                type="checkbox"
                checked={facilityConfig.hasInternalPharmacy}
                onChange={(e) => {
                  updateFacilityConfig({ hasInternalPharmacy: e.target.checked });
                  notifySaved(
                    e.target.checked
                      ? "Internal Pharmacy enabled inside facility menu"
                      : "Internal Pharmacy disabled; prescriptions route to external pharmacies",
                  );
                }}
                className="mt-1 h-4 w-4 accent-[#0030a0]"
              />
              <div>
                <p className="text-sm font-semibold text-[#1a1c21]">Has Internal Pharmacy</p>
                <p className="mt-0.5 text-xs text-[#434655]">
                  Controls internal dispensing and medication inventory visibility.
                </p>
              </div>
            </label>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#c4c5d7] bg-[#f9f9ff] p-4">
              <input
                type="checkbox"
                disabled={facilityConfig.providerType !== "hospital"}
                checked={facilityConfig.hasInpatientBeds}
                onChange={(e) => {
                  updateFacilityConfig({ hasInpatientBeds: e.target.checked });
                  notifySaved("Inpatient ward capability updated");
                }}
                className="mt-1 h-4 w-4 accent-[#0030a0]"
              />
              <div>
                <p className="text-sm font-semibold text-[#1a1c21]">Inpatient Wards & Beds</p>
                <p className="mt-0.5 text-xs text-[#434655]">
                  Enables ward admissions, bed transfers, and discharge workflows for hospitals.
                </p>
              </div>
            </label>
          </div>
        )}
      </PanelCard>

      {/* Branches & Departments */}
      <div className="grid gap-6 lg:grid-cols-2">
        <PanelCard title="Facility Branches" subtitle="Physical locations operating under this provider">
          <div className="space-y-2.5">
            {facilityConfig.branches.map((branch) => (
              <div
                key={branch.id}
                className="flex items-start justify-between gap-3 rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3.5"
              >
                <div>
                  <p className="text-sm font-semibold text-[#1a1c21]">
                    {branch.name}{" "}
                    <span className="font-mono text-xs text-[#434655]">({branch.code})</span>
                  </p>
                  <p className="mt-0.5 text-xs text-[#434655]">
                    {branch.address}, {branch.city} · {branch.operatingHours}
                  </p>
                </div>
                <StatusBadge
                  label={branch.isPrimary ? "Primary" : "Branch"}
                  tone={branch.isPrimary ? "info" : "neutral"}
                />
              </div>
            ))}
          </div>

          <form onSubmit={handleAddBranch} className="mt-4 grid gap-2.5 sm:grid-cols-3">
            <input
              type="text"
              required
              placeholder="Branch name"
              value={branchName}
              onChange={(e) => setBranchName(e.target.value)}
              className="rounded-lg border border-[#c4c5d7] bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Street address"
              value={branchAddress}
              onChange={(e) => setBranchAddress(e.target.value)}
              className="rounded-lg border border-[#c4c5d7] bg-white px-3 py-2 text-xs"
            />
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="City"
                value={branchCity}
                onChange={(e) => setBranchCity(e.target.value)}
                className="w-full rounded-lg border border-[#c4c5d7] bg-white px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#0030a0] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0f45cf]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add
              </button>
            </div>
          </form>
        </PanelCard>

        <PanelCard
          title="Departments & Internal Units"
          subtitle="Scoped inside the hospital tenant without separate provider accounts"
        >
          <div className="space-y-2.5">
            {facilityConfig.departments.map((dept) => (
              <div
                key={dept.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3.5"
              >
                <div className="flex items-center gap-2.5">
                  <Building2 className="h-4 w-4 text-[#0030a0]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#1a1c21]">{dept.name}</p>
                    <p className="text-xs text-[#434655]">Lead: {dept.headOfUnit}</p>
                  </div>
                </div>
                <StatusBadge label={dept.isActive ? "Active" : "Inactive"} tone="success" />
              </div>
            ))}
          </div>

          <form onSubmit={handleAddDepartment} className="mt-4 grid gap-2.5 sm:grid-cols-3">
            <input
              type="text"
              required
              placeholder="Department or unit name"
              value={deptName}
              onChange={(e) => setDeptName(e.target.value)}
              className="rounded-lg border border-[#c4c5d7] bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Head of unit"
              value={deptHead}
              onChange={(e) => setDeptHead(e.target.value)}
              className="rounded-lg border border-[#c4c5d7] bg-white px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#0030a0] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0f45cf]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Department
            </button>
          </form>
        </PanelCard>
      </div>

      {/* Staff Credentials & Role Permissions */}
      <PanelCard
        title="Staff Roster & Regulatory Credentials"
        subtitle="Provider-scoped roles and regulatory board license verification (MDCN, NMCN, PCN, MLSCN)"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#c4c5d7] text-xs uppercase tracking-wider text-[#434655]">
                <th className="py-2 pr-4">Staff Member</th>
                <th className="py-2 pr-4">Role</th>
                <th className="py-2 pr-4">Regulatory Body</th>
                <th className="py-2 pr-4">License Number</th>
                <th className="py-2">Credential Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c4c5d7]/60">
              {facilityConfig.staff.map((member) => (
                <tr key={member.id}>
                  <td className="py-2.5 pr-4">
                    <p className="font-medium text-[#1a1c21]">{member.fullName}</p>
                    <p className="text-xs text-[#434655]">{member.email}</p>
                  </td>
                  <td className="py-2.5 pr-4 font-mono text-xs text-[#0030a0]">{member.role}</td>
                  <td className="py-2.5 pr-4 text-xs text-[#434655]">{member.regulatoryBody}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs text-[#1a1c21]">
                    {member.licenseNumber}
                  </td>
                  <td className="py-2.5">
                    <StatusBadge
                      label={member.credentialStatus}
                      tone={member.credentialStatus === "verified" ? "success" : "warning"}
                    />
                  </td>
                </tr>
              ))}
              {facilityConfig.staff.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-4 text-center text-xs text-[#434655]">
                    No staff members registered for this facility yet. Add a staff member below.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <form onSubmit={handleAddStaff} className="mt-4 grid gap-2.5 sm:grid-cols-5">
          <input
            type="text"
            required
            placeholder="Full name"
            value={staffName}
            onChange={(e) => setStaffName(e.target.value)}
            className="rounded-lg border border-[#c4c5d7] bg-white px-3 py-2 text-xs"
          />
          <input
            type="email"
            required
            placeholder="Staff email"
            value={staffEmail}
            onChange={(e) => setStaffEmail(e.target.value)}
            className="rounded-lg border border-[#c4c5d7] bg-white px-3 py-2 text-xs"
          />
          <select
            value={staffRole}
            onChange={(e) => setStaffRole(e.target.value as StaffRole)}
            className="rounded-lg border border-[#c4c5d7] bg-white px-3 py-2 text-xs"
          >
            <option value="clinician">Clinician</option>
            <option value="nurse">Nurse</option>
            <option value="lab_technician">Lab Technician</option>
            <option value="pharmacist">Pharmacist</option>
            <option value="billing_officer">Billing Officer</option>
            <option value="receptionist">Receptionist</option>
            <option value="facility_admin">Facility Admin</option>
          </select>
          <input
            type="text"
            placeholder="License (e.g. MDCN/R/...)"
            value={staffLicense}
            onChange={(e) => setStaffLicense(e.target.value)}
            className="rounded-lg border border-[#c4c5d7] bg-white px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#0030a0] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0f45cf]"
          >
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            Add Staff
          </button>
        </form>
      </PanelCard>

      {/* Service Catalogue & Pricing */}
      <PanelCard
        title="Service Catalogue & Itemized Pricing"
        subtitle="Configured prices used during billing and care-session claim submissions"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#c4c5d7] text-xs uppercase tracking-wider text-[#434655]">
                <th className="py-2 pr-4">Code</th>
                <th className="py-2 pr-4">Service Name</th>
                <th className="py-2 pr-4">Department</th>
                <th className="py-2 pr-4">Unit Price</th>
                <th className="py-2">VitaSave Eligible</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c4c5d7]/60">
              {facilityConfig.services.map((srv) => (
                <tr key={srv.id}>
                  <td className="py-2.5 pr-4 font-mono text-xs text-[#434655]">{srv.code}</td>
                  <td className="py-2.5 pr-4 font-medium text-[#1a1c21]">{srv.name}</td>
                  <td className="py-2.5 pr-4 text-xs text-[#434655]">{srv.departmentName}</td>
                  <td className="py-2.5 pr-4 font-semibold text-[#1a1c21]">
                    {formatCurrencyCents(srv.unitPriceCents, srv.currencyCode)}
                  </td>
                  <td className="py-2.5">
                    <StatusBadge
                      label={srv.vitasaveEligible ? "Covered" : "Self-Pay Only"}
                      tone={srv.vitasaveEligible ? "success" : "neutral"}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={handleAddService} className="mt-4 grid gap-2.5 sm:grid-cols-4">
          <input
            type="text"
            required
            placeholder="Service name (e.g. Malaria Parasite Test)"
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            className="sm:col-span-2 rounded-lg border border-[#c4c5d7] bg-white px-3 py-2 text-xs"
          />
          <input
            type="number"
            min="0"
            step="100"
            required
            placeholder="Price in NGN"
            value={servicePriceNaira}
            onChange={(e) => setServicePriceNaira(e.target.value)}
            className="rounded-lg border border-[#c4c5d7] bg-white px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#0030a0] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0f45cf]"
          >
            <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
            Add Service
          </button>
        </form>
      </PanelCard>
    </div>
  );
}
