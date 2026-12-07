"use client";

import React from "react";
import {
  Activity,
  Building2,
  CalendarClock,
  FlaskConical,
  LayoutDashboard,
  Pill,
  Receipt,
  Share2,
  Users,
} from "lucide-react";

import { WorkspaceShell, type SidebarNavItem } from "@/components/layout/WorkspaceShell";
import { useProviderWorkspace } from "@/components/provider/ProviderWorkspaceContext";
import { StatusBadge } from "@/components/ui/Primitives";
import { getProviderTypeLabel } from "@/lib/rbac";
import type { StaffRole } from "@/types/ehr";

export function ProviderShellClient({ children }: { children: React.ReactNode }) {
  const {
    user,
    isPreviewMode,
    facilityConfig,
    allFacilityConfigs,
    activeStaffRole,
    capabilities,
    switchActiveFacility,
    setActiveStaffRole,
  } = useProviderWorkspace();

  const navItems: SidebarNavItem[] = [
    {
      label: "Clinical Overview",
      href: "/provider",
      icon: <LayoutDashboard className="h-4 w-4" aria-hidden="true" />,
    },
    ...(capabilities.showClinicalEhr
      ? [
          {
            label: "Patients & Full EHR",
            href: "/provider/patients",
            icon: <Users className="h-4 w-4" aria-hidden="true" />,
          },
        ]
      : []),
    ...(capabilities.showHospitalOperations
      ? [
          {
            label: "Appointments & Wards",
            href: "/provider/operations",
            icon: <CalendarClock className="h-4 w-4" aria-hidden="true" />,
          },
        ]
      : []),
    ...(capabilities.showLaboratory
      ? [
          {
            label: "Laboratory",
            href: "/provider/laboratory",
            icon: <FlaskConical className="h-4 w-4" aria-hidden="true" />,
            badge: facilityConfig.providerType === "hospital" ? "Internal" : "Unit",
          },
        ]
      : []),
    ...(capabilities.showPharmacy
      ? [
          {
            label: "Pharmacy",
            href: "/provider/pharmacy",
            icon: <Pill className="h-4 w-4" aria-hidden="true" />,
            badge: facilityConfig.providerType === "hospital" ? "Internal" : "Dispense",
          },
        ]
      : []),
    ...(capabilities.showReferrals
      ? [
          {
            label: "Referrals & Sharing",
            href: "/provider/referrals",
            icon: <Share2 className="h-4 w-4" aria-hidden="true" />,
          },
        ]
      : []),
    ...(capabilities.showBilling
      ? [
          {
            label: "Billing & Care Sessions",
            href: "/provider/billing",
            icon: <Receipt className="h-4 w-4" aria-hidden="true" />,
          },
        ]
      : []),
    ...(capabilities.showFacilityConfig
      ? [
          {
            label: "Facility & Staff Setup",
            href: "/provider/facility",
            icon: <Building2 className="h-4 w-4" aria-hidden="true" />,
          },
        ]
      : []),
  ];

  return (
    <WorkspaceShell
      portalTitle="VitaSave HMS"
      portalSubtitle={getProviderTypeLabel(facilityConfig.providerType)}
      homeHref="/provider"
      loginHref="/provider/login"
      user={user}
      isPreviewMode={isPreviewMode}
      navItems={navItems}
      headerContext={
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-[#1a1c21]">
            {facilityConfig.providerName}
          </span>
          <StatusBadge label={getProviderTypeLabel(facilityConfig.providerType)} tone="info" />
          <StatusBadge
            label={
              facilityConfig.verificationStatus === "verified" ? "Verified Provider" : "Pending"
            }
            tone={facilityConfig.verificationStatus === "verified" ? "success" : "warning"}
          />
        </div>
      }
      headerActions={
        <div className="flex flex-wrap items-center gap-2">
          {isPreviewMode && (
            <>
              <label htmlFor="facility-switcher" className="sr-only">
                Active facility workspace
              </label>
              <select
                id="facility-switcher"
                value={facilityConfig.providerId}
                onChange={(e) => switchActiveFacility(e.target.value)}
                className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-2.5 py-1.5 text-xs font-medium text-[#1a1c21]"
              >
                {allFacilityConfigs.map((cfg) => (
                  <option key={cfg.providerId} value={cfg.providerId}>
                    {cfg.providerName} ({cfg.providerType})
                  </option>
                ))}
              </select>

              <label htmlFor="role-switcher" className="sr-only">
                Active staff role preview
              </label>
              <select
                id="role-switcher"
                value={activeStaffRole}
                onChange={(e) => setActiveStaffRole(e.target.value as StaffRole)}
                className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-2.5 py-1.5 text-xs font-medium text-[#1a1c21]"
              >
                <option value="facility_admin">Role: Facility Admin</option>
                <option value="clinician">Role: Clinician</option>
                <option value="nurse">Role: Nurse</option>
                <option value="lab_technician">Role: Lab Technician</option>
                <option value="pharmacist">Role: Pharmacist</option>
                <option value="billing_officer">Role: Billing Officer</option>
                <option value="receptionist">Role: Receptionist</option>
              </select>
            </>
          )}
          <span className="hidden items-center gap-1.5 rounded-lg border border-[#c4c5d7] bg-[#f3f3fa] px-2.5 py-1.5 text-xs font-medium text-[#434655] sm:inline-flex">
            <Activity className="h-3.5 w-3.5 text-[#0030a0]" aria-hidden="true" />
            {facilityConfig.branches.length} Branch
            {facilityConfig.branches.length === 1 ? "" : "es"}
          </span>
        </div>
      }
    >
      {children}
    </WorkspaceShell>
  );
}
