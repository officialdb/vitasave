"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Search, ShieldAlert, UserCheck, UserX } from "lucide-react";

import { BackendGapNotice, InlineAlert, PanelCard, StatusBadge } from "@/components/ui/Primitives";
import { ApiClientError } from "@/lib/api/client";
import { adminApi } from "@/lib/api/endpoints";
import type { CaregiverRead, SupportTicketRead, UserRead } from "@/types/api";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRead[]>([]);
  const [caregivers, setCaregivers] = useState<CaregiverRead[]>([]);
  const [tickets, setTickets] = useState<SupportTicketRead[]>([]);
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState<{ tone: "success" | "error" | "info"; text: string } | null>(
    null,
  );
  const [loading, setLoading] = useState(true);

  const loadUsersAndSupport = useCallback(async (search?: string) => {
    setLoading(true);
    try {
      const [u, c, t] = await Promise.all([
        adminApi.listUsers(search ? { q: search } : undefined),
        adminApi.listCaregivers(),
        adminApi.listTickets(),
      ]);
      setUsers(u);
      setCaregivers(c);
      setTickets(t);
    } catch (err) {
      const msg = err instanceof ApiClientError ? err.detail : "Unable to load admin user records.";
      setNotice({ tone: "info", text: msg });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([adminApi.listUsers(), adminApi.listCaregivers(), adminApi.listTickets()])
      .then(([u, c, t]) => {
        if (!active) return;
        setUsers(u);
        setCaregivers(c);
        setTickets(t);
      })
      .catch((err) => {
        if (!active) return;
        const msg = err instanceof ApiClientError ? err.detail : "Unable to load admin user records.";
        setNotice({ tone: "info", text: msg });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function toggleUserActive(user: UserRead) {
    try {
      const updated = await adminApi.updateUser(user.id, { is_active: !user.is_active });
      setUsers((prev) => prev.map((u) => (u.id === user.id ? updated : u)));
      setNotice({
        tone: "success",
        text: `Account ${updated.email} ${updated.is_active ? "reactivated" : "suspended"}.`,
      });
    } catch (err) {
      setNotice({
        tone: "error",
        text: err instanceof ApiClientError ? err.detail : "Failed to update user status.",
      });
    }
  }

  async function handleCloseTicket(ticketId: string) {
    try {
      const updated = await adminApi.closeTicket(ticketId);
      setTickets((prev) => prev.map((t) => (t.id === ticketId ? updated : t)));
      setNotice({ tone: "success", text: `Support ticket "${updated.subject}" closed.` });
    } catch (err) {
      setNotice({
        tone: "error",
        text: err instanceof ApiClientError ? err.detail : "Failed to close ticket.",
      });
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#1a1c21]">User Management & Support</h1>
        <p className="text-sm text-[#434655]">
          Manage patient accounts, statuses, caregivers, support tickets, and account investigations.
        </p>
      </div>

      <BackendGapNotice
        endpoint="/api/v1/admin/kyc/pending & /api/v1/admin/users/{id}/investigate"
        requirement="User list, account status toggles, caregiver monitoring, and support ticket closures connect live to FastAPI. Tier-2 KYC approval queues and structured account investigations require FastAPI admin extensions."
      />

      {notice && <InlineAlert tone={notice.tone} message={notice.text} />}

      {/* Patient & Account Directory */}
      <PanelCard
        title="Patient & Platform Accounts"
        subtitle="Backed live by GET /api/v1/admin/users and PATCH /api/v1/admin/users/{id}"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadUsersAndSupport(query);
          }}
          className="mb-4 flex gap-2"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#434655]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search accounts by email, full name, or phone..."
              className="w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] py-2 pr-3 pl-9 text-sm"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-[#0030a0] px-4 py-2 text-xs font-semibold text-white"
          >
            Search
          </button>
        </form>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#c4c5d7] text-xs uppercase tracking-wider text-[#434655]">
                <th className="py-2 pr-4">Account</th>
                <th className="py-2 pr-4">Phone</th>
                <th className="py-2 pr-4">Role</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c4c5d7]/60">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="py-3 pr-4">
                    <p className="font-semibold text-[#1a1c21]">{u.full_name || "Unnamed User"}</p>
                    <p className="text-xs text-[#434655]">{u.email}</p>
                  </td>
                  <td className="py-3 pr-4 text-xs text-[#434655]">{u.phone_number || "Not set"}</td>
                  <td className="py-3 pr-4 font-mono text-xs text-[#0030a0]">{u.role}</td>
                  <td className="py-3 pr-4">
                    <div className="flex flex-wrap gap-1.5">
                      <StatusBadge
                        label={u.is_active ? "Active" : "Suspended"}
                        tone={u.is_active ? "success" : "danger"}
                      />
                      <StatusBadge
                        label={u.is_verified ? "Verified" : "Unverified"}
                        tone={u.is_verified ? "info" : "warning"}
                      />
                    </div>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => toggleUserActive(u)}
                      className={`inline-flex items-center gap-1 rounded px-2.5 py-1.5 text-xs font-semibold ${
                        u.is_active
                          ? "border border-[#ba1a1a]/30 bg-[#fdecea] text-[#ba1a1a]"
                          : "bg-[#2e7d32] text-white"
                      }`}
                    >
                      {u.is_active ? (
                        <>
                          <UserX className="h-3.5 w-3.5" aria-hidden="true" />
                          Suspend
                        </>
                      ) : (
                        <>
                          <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          Reactivate
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
              {!loading && users.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-xs text-[#434655]">
                    No user accounts returned from FastAPI.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </PanelCard>

      {/* Support & Caregiver Oversight */}
      <div className="grid gap-6 lg:grid-cols-2">
        <PanelCard
          title="User Support Tickets"
          subtitle="Live from GET /api/v1/admin/support/tickets"
        >
          {tickets.length === 0 ? (
            <p className="text-sm text-[#434655]">No support tickets in queue.</p>
          ) : (
            <div className="space-y-3">
              {tickets.map((tk) => (
                <div
                  key={tk.id}
                  className="flex flex-wrap items-start justify-between gap-3 rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[#1a1c21]">{tk.subject}</p>
                    <p className="mt-0.5 text-[#434655]">
                      {tk.topic} · Priority: {tk.priority}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge
                      label={tk.status}
                      tone={tk.status === "closed" ? "neutral" : "warning"}
                    />
                    {tk.status !== "closed" && (
                      <button
                        type="button"
                        onClick={() => handleCloseTicket(tk.id)}
                        className="inline-flex items-center gap-1 rounded bg-[#0030a0] px-2.5 py-1 font-semibold text-white"
                      >
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Close
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </PanelCard>

        <PanelCard
          title="Caregiver Linkages & Account Investigations"
          subtitle="Live from GET /api/v1/admin/caregivers"
        >
          {caregivers.length === 0 ? (
            <div className="flex items-start gap-2.5 rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3.5 text-xs text-[#434655]">
              <ShieldAlert className="mt-0.5 h-4 w-4 text-[#0030a0]" aria-hidden="true" />
              <p>
                No active caregiver authorizations returned yet. When patients invite caregivers, access levels and audit trails appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {caregivers.map((cg) => (
                <div
                  key={cg.id}
                  className="flex items-center justify-between rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[#1a1c21]">
                      {cg.name} ({cg.relationship_type})
                    </p>
                    <p className="text-[#434655]">Access: {cg.access_level}</p>
                  </div>
                  <StatusBadge label={cg.status} tone="info" />
                </div>
              ))}
            </div>
          )}
        </PanelCard>
      </div>
    </div>
  );
}
