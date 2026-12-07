"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Building2,
  FileCheck2,
  ShieldCheck,
  Users,
} from "lucide-react";

import { InlineAlert, PanelCard, StatusBadge } from "@/components/ui/Primitives";
import { ApiClientError } from "@/lib/api/client";
import { adminApi } from "@/lib/api/endpoints";
import { formatCurrencyCents } from "@/lib/currency";
import type { AdminDashboardOverview, ClaimRead, SupportTicketRead } from "@/types/api";

export default function AdminOverviewPage() {
  const [overview, setOverview] = useState<AdminDashboardOverview | null>(null);
  const [recentClaims, setRecentClaims] = useState<ClaimRead[]>([]);
  const [recentTickets, setRecentTickets] = useState<SupportTicketRead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const [ov, clms, tks] = await Promise.all([
          adminApi.getOverview(),
          adminApi.listClaims(),
          adminApi.listTickets(),
        ]);
        if (!active) return;
        setOverview(ov);
        setRecentClaims(clms.slice(0, 5));
        setRecentTickets(tks.slice(0, 5));
      } catch (err) {
        if (!active) return;
        const message =
          err instanceof ApiClientError
            ? err.detail
            : "Unable to load live admin overview from FastAPI.";
        setError(message);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#1a1c21]">Platform Operations Overview</h1>
        <p className="text-sm text-[#434655]">
          Live network activity, user verification, provider directory health, claims pipeline, and operational alerts.
        </p>
      </div>

      {error && (
        <InlineAlert
          tone="info"
          title="Live FastAPI Connection Notice"
          message={`${error} If using a Development Preview session without FastAPI running, live overview counters stay unavailable until FastAPI is connected at VITASAVE_API_BASE_URL.`}
        />
      )}

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-[#c4c5d7] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#434655]">
              Total Patients & Users
            </span>
            <Users className="h-4 w-4 text-[#0030a0]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#1a1c21]">
            {loading ? "..." : overview ? overview.total_users : "0"}
          </p>
          <p className="mt-1 text-xs text-[#434655]">
            {overview
              ? `${overview.active_users} active · ${overview.verified_users} verified`
              : "From GET /api/v1/admin/overview"}
          </p>
        </div>

        <div className="rounded-xl border border-[#c4c5d7] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#434655]">
              Registered Providers
            </span>
            <Building2 className="h-4 w-4 text-[#0030a0]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#1a1c21]">
            {loading ? "..." : overview ? overview.total_providers : "0"}
          </p>
          <p className="mt-1 text-xs text-[#434655]">Hospitals, clinics, labs & pharmacies</p>
        </div>

        <div className="rounded-xl border border-[#c4c5d7] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#434655]">
              Claims Tracked
            </span>
            <FileCheck2 className="h-4 w-4 text-[#2e7d32]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#1a1c21]">
            {loading
              ? "..."
              : overview
                ? Object.values(overview.claim_status_counts).reduce((a, b) => a + b, 0)
                : "0"}
          </p>
          <p className="mt-1 text-xs text-[#434655]">
            {overview && Object.keys(overview.claim_status_counts).length > 0
              ? Object.entries(overview.claim_status_counts)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(" · ")
              : "No claims recorded yet"}
          </p>
        </div>

        <div className="rounded-xl border border-[#c4c5d7] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#434655]">
              Open Support Tickets
            </span>
            <AlertCircle className="h-4 w-4 text-[#b45309]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#1a1c21]">
            {loading ? "..." : overview?.support_ticket_status_counts?.open ?? 0}
          </p>
          <p className="mt-1 text-xs text-[#434655]">
            Referrals:{" "}
            {overview
              ? Object.values(overview.referral_status_counts).reduce((a, b) => a + b, 0)
              : 0}{" "}
            total
          </p>
        </div>
      </div>

      {/* Activity & Operational Alerts */}
      <div className="grid gap-6 lg:grid-cols-12">
        <PanelCard
          className="lg:col-span-7"
          title="Recent Claims Activity"
          subtitle="Live feed from GET /api/v1/admin/claims"
          actions={
            <Link
              href="/admin/finance"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0030a0] hover:underline"
            >
              Financial Management
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        >
          {recentClaims.length === 0 ? (
            <p className="text-sm text-[#434655]">No live claims present in FastAPI database.</p>
          ) : (
            <div className="space-y-2.5">
              {recentClaims.map((claim) => (
                <div
                  key={claim.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3 text-xs"
                >
                  <div>
                    <p className="font-mono font-bold text-[#0030a0]">{claim.claim_number}</p>
                    <p className="text-[#1a1c21]">
                      {claim.provider_name} · {claim.service_name}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#1a1c21]">
                      {formatCurrencyCents(claim.amount_cents)}
                    </span>
                    <StatusBadge
                      label={claim.status}
                      tone={claim.status === "approved" ? "success" : "warning"}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </PanelCard>

        <PanelCard
          className="lg:col-span-5"
          title="Operational Alerts & Governance"
          subtitle="Separation of duties & support queue"
          actions={
            <Link
              href="/admin/compliance"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0030a0] hover:underline"
            >
              Compliance Desk
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        >
          <div className="space-y-3">
            <div className="flex items-start gap-2.5 rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3 text-xs">
              <ShieldCheck className="mt-0.5 h-4 w-4 text-[#2e7d32]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1a1c21]">Clinical Record Isolation Enforced</p>
                <p className="mt-0.5 text-[#434655]">
                  Administrative roles cannot inspect private clinical notes without an explicitly authorized investigation ticket.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-[#c4c5d7] bg-white p-3 text-xs">
              <div className="flex items-center justify-between font-semibold text-[#1a1c21]">
                <span>Support Escalations</span>
                <Activity className="h-3.5 w-3.5 text-[#0030a0]" aria-hidden="true" />
              </div>
              {recentTickets.length === 0 ? (
                <p className="mt-1.5 text-[#434655]">No active support tickets.</p>
              ) : (
                <ul className="mt-2 space-y-1.5">
                  {recentTickets.map((tk) => (
                    <li key={tk.id} className="flex items-center justify-between text-[#434655]">
                      <span className="truncate font-medium text-[#1a1c21]">{tk.subject}</span>
                      <StatusBadge label={tk.status} tone="info" />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </PanelCard>
      </div>
    </div>
  );
}
