"use client";

import React, { useState } from "react";
import { Bell, Settings, ShieldCheck, Users } from "lucide-react";

import { BackendGapNotice, InlineAlert, PanelCard, StatusBadge } from "@/components/ui/Primitives";
import { isDevPreviewAvailable } from "@/lib/config";
import { PREVIEW_ADMIN_STAFF } from "@/lib/preview/store";
import type { AdminStaffMember } from "@/types/ehr";

export default function AdminPlatformPage() {
  const [staff, setStaff] = useState<AdminStaffMember[]>(
    isDevPreviewAvailable() ? PREVIEW_ADMIN_STAFF : [],
  );
  const [staffName, setStaffName] = useState("");
  const [staffEmail, setStaffEmail] = useState("");
  const [staffRole, setStaffRole] = useState<AdminStaffMember["role"]>("operations_admin");
  const [notifTitle, setNotifTitle] = useState("");
  const [notifBody, setNotifBody] = useState("");
  const [sessionTtlMinutes, setSessionTtlMinutes] = useState("5");
  const [notice, setNotice] = useState<string | null>(null);

  function handleAddStaff(e: React.FormEvent) {
    e.preventDefault();
    if (!staffName.trim() || !staffEmail.trim()) return;
    setStaff((prev) => [
      ...prev,
      {
        id: `adm-stf-${Date.now()}`,
        fullName: staffName.trim(),
        email: staffEmail.trim(),
        role: staffRole,
        requiresDualApprovalForFinance:
          staffRole === "finance_approver" || staffRole === "super_admin",
        canAccessClinicalInvestigations:
          staffRole === "compliance_officer" || staffRole === "super_admin",
        isActive: true,
      },
    ]);
    setStaffName("");
    setStaffEmail("");
    setNotice("Internal staff permission profile queued (requires FastAPI /api/v1/admin/staff).");
  }

  function handleBroadcast(e: React.FormEvent) {
    e.preventDefault();
    if (!notifTitle.trim() || !notifBody.trim()) return;
    setNotifTitle("");
    setNotifBody("");
    setNotice(
      "Platform notification dispatch prepared (requires FastAPI /api/v1/admin/notifications/broadcast).",
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#1a1c21]">Platform Administration</h1>
        <p className="text-sm text-[#434655]">
          Internal staff accounts, separation-of-duties roles, notification management, and operational settings.
        </p>
      </div>

      <BackendGapNotice
        endpoint="/api/v1/admin/staff, /roles, /notifications/broadcast, /settings"
        requirement="Granular internal admin RBAC, dual-approval settings, and platform notification broadcasts require FastAPI platform administration endpoints."
      />

      {notice && <InlineAlert tone="info" message={notice} />}

      <PanelCard
        title="Internal Staff & Separation-of-Duties Matrix"
        subtitle="Enforces separate boundaries for financial approvals, provider verification, and audited clinical investigations"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#c4c5d7] text-xs uppercase tracking-wider text-[#434655]">
                <th className="py-2 pr-4">Staff Member</th>
                <th className="py-2 pr-4">Internal Role</th>
                <th className="py-2 pr-4">Financial Dual Approval</th>
                <th className="py-2">Audited Clinical Investigation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c4c5d7]/60">
              {staff.map((member) => (
                <tr key={member.id}>
                  <td className="py-3 pr-4">
                    <p className="font-semibold text-[#1a1c21]">{member.fullName}</p>
                    <p className="text-xs text-[#434655]">{member.email}</p>
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-[#0030a0]">{member.role}</td>
                  <td className="py-3 pr-4">
                    <StatusBadge
                      label={member.requiresDualApprovalForFinance ? "Authorized (2-Person)" : "Restricted"}
                      tone={member.requiresDualApprovalForFinance ? "info" : "neutral"}
                    />
                  </td>
                  <td className="py-3">
                    <StatusBadge
                      label={
                        member.canAccessClinicalInvestigations ? "Audited Gate Allowed" : "Blocked"
                      }
                      tone={member.canAccessClinicalInvestigations ? "success" : "danger"}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={handleAddStaff} className="mt-4 grid gap-2.5 sm:grid-cols-4">
          <input
            type="text"
            required
            placeholder="Full name"
            value={staffName}
            onChange={(e) => setStaffName(e.target.value)}
            className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
          />
          <input
            type="email"
            required
            placeholder="vitasave.ng email"
            value={staffEmail}
            onChange={(e) => setStaffEmail(e.target.value)}
            className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
          />
          <select
            value={staffRole}
            onChange={(e) => setStaffRole(e.target.value as AdminStaffMember["role"])}
            className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
          >
            <option value="operations_admin">Operations Admin</option>
            <option value="finance_approver">Finance Approver</option>
            <option value="compliance_officer">Compliance Officer</option>
            <option value="provider_verifier">Provider Verifier</option>
            <option value="support_agent">Support Agent</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#0030a0] px-3 py-2 text-xs font-semibold text-white"
          >
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            Assign Staff Role
          </button>
        </form>
      </PanelCard>

      <div className="grid gap-6 lg:grid-cols-2">
        <PanelCard
          title="Notification Management"
          subtitle="Dispatch system alerts to patients or verified healthcare facilities"
        >
          <form onSubmit={handleBroadcast} className="space-y-3">
            <input
              type="text"
              required
              placeholder="Notification title"
              value={notifTitle}
              onChange={(e) => setNotifTitle(e.target.value)}
              className="w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
            />
            <textarea
              rows={3}
              required
              placeholder="Message content"
              value={notifBody}
              onChange={(e) => setNotifBody(e.target.value)}
              className="w-full rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0030a0] px-4 py-2 text-xs font-semibold text-white"
            >
              <Bell className="h-3.5 w-3.5" aria-hidden="true" />
              Queue Broadcast
            </button>
          </form>
        </PanelCard>

        <PanelCard
          title="Operational Configuration"
          subtitle="Platform-wide security and care-session guardrails"
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3">
              <div>
                <p className="font-semibold text-[#1a1c21]">Care-Session Token Expiry</p>
                <p className="text-[#434655]">Default FastAPI VS-XXXX token validity window</p>
              </div>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min="1"
                  max="15"
                  value={sessionTtlMinutes}
                  onChange={(e) => setSessionTtlMinutes(e.target.value)}
                  className="w-16 rounded border border-[#c4c5d7] bg-white px-2 py-1 text-right font-mono"
                />
                <span>min</span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#2e7d32]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1a1c21]">Require Maker-Checker Settlement</p>
                  <p className="text-[#434655]">Two-person verification on payout releases</p>
                </div>
              </div>
              <StatusBadge label="Enforced" tone="success" />
            </div>

            <button
              type="button"
              onClick={() =>
                setNotice(
                  "Operational settings review recorded (persists via FastAPI /api/v1/admin/settings).",
                )
              }
              className="inline-flex items-center gap-1.5 rounded-md border border-[#0030a0] bg-white px-4 py-2 font-semibold text-[#0030a0]"
            >
              <Settings className="h-3.5 w-3.5" aria-hidden="true" />
              Save Configuration
            </button>
          </div>
        </PanelCard>
      </div>
    </div>
  );
}
