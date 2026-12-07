"use client";

import React, { useEffect, useState } from "react";
import { Building2, CheckCircle2, Plus, ShieldOff } from "lucide-react";

import { InlineAlert, PanelCard, StatusBadge } from "@/components/ui/Primitives";
import { ApiClientError } from "@/lib/api/client";
import { adminApi } from "@/lib/api/endpoints";
import type { ProviderRead } from "@/types/api";

export default function AdminProvidersPage() {
  const [providers, setProviders] = useState<ProviderRead[]>([]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [notice, setNotice] = useState<{ tone: "success" | "error" | "info"; text: string } | null>(
    null,
  );

  // Onboarding / creation form
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Hospitals");
  const [city, setCity] = useState("Lagos");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    let active = true;
    adminApi
      .listProviders(categoryFilter ? { category: categoryFilter } : undefined)
      .then((items) => {
        if (active) setProviders(items);
      })
      .catch((err) => {
        if (!active) return;
        setNotice({
          tone: "info",
          text:
            err instanceof ApiClientError
              ? err.detail
              : "Connect FastAPI /api/v1/admin/providers to manage live providers.",
        });
      });
    return () => {
      active = false;
    };
  }, [categoryFilter]);

  async function handleOnboardProvider(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      const created = await adminApi.createProvider({
        name: name.trim(),
        category,
        city: city.trim(),
        address: address.trim() || undefined,
        phone: phone.trim() || undefined,
        is_verified: false,
        accepts_vitasave: false,
      });
      setProviders((prev) => [created, ...prev]);
      setName("");
      setAddress("");
      setPhone("");
      setNotice({
        tone: "success",
        text: `Provider "${created.name}" onboarded in pending-verification state.`,
      });
    } catch (err) {
      setNotice({
        tone: "error",
        text: err instanceof ApiClientError ? err.detail : "Failed to create provider.",
      });
    }
  }

  async function toggleVerification(provider: ProviderRead) {
    try {
      const updated = await adminApi.updateProvider(provider.id, {
        is_verified: !provider.is_verified,
        accepts_vitasave: !provider.is_verified,
        badge: !provider.is_verified ? "Verified" : "Suspended",
      });
      setProviders((prev) => prev.map((p) => (p.id === provider.id ? updated : p)));
      setNotice({
        tone: "success",
        text: `${updated.name} is now ${updated.is_verified ? "verified & active" : "suspended"}.`,
      });
    } catch (err) {
      setNotice({
        tone: "error",
        text: err instanceof ApiClientError ? err.detail : "Failed to update provider status.",
      });
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#1a1c21]">
          Provider Onboarding, Verification & Network Oversight
        </h1>
        <p className="text-sm text-[#434655]">
          Onboard hospitals, clinics, laboratories, and pharmacies, verify credentials, and manage network approval or suspension.
        </p>
      </div>

      {notice && <InlineAlert tone={notice.tone} message={notice.text} />}

      {/* Onboard New Provider */}
      <PanelCard
        title="Onboard Healthcare Provider"
        subtitle="Creates a new provider organization via POST /api/v1/admin/providers (pending verification)"
      >
        <form onSubmit={handleOnboardProvider} className="grid gap-3 sm:grid-cols-5">
          <input
            type="text"
            required
            placeholder="Provider legal name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-xs"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-xs"
          >
            <option value="Hospitals">Hospital</option>
            <option value="Specialists">Clinic / Specialist</option>
            <option value="Labs">Laboratory</option>
            <option value="Pharmacies">Pharmacy</option>
          </select>
          <input
            type="text"
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-xs"
          />
          <input
            type="text"
            placeholder="Facility address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#0030a0] px-3 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Onboard Provider
          </button>
        </form>
      </PanelCard>

      {/* Provider Network Table */}
      <PanelCard
        title="Participating Provider Directory"
        subtitle="Filter by provider category and approve or suspend network participation"
        actions={
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter providers by category"
            className="rounded-lg border border-[#c4c5d7] bg-white px-3 py-1.5 text-xs font-medium"
          >
            <option value="">All Categories</option>
            <option value="Hospitals">Hospitals</option>
            <option value="Specialists">Clinics / Specialists</option>
            <option value="Labs">Laboratories</option>
            <option value="Pharmacies">Pharmacies</option>
          </select>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#c4c5d7] text-xs uppercase tracking-wider text-[#434655]">
                <th className="py-2 pr-4">Provider</th>
                <th className="py-2 pr-4">Category</th>
                <th className="py-2 pr-4">Location</th>
                <th className="py-2 pr-4">Capabilities / Facilities</th>
                <th className="py-2 pr-4">Verification</th>
                <th className="py-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c4c5d7]/60">
              {providers.map((prov) => (
                <tr key={prov.id}>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-[#0030a0]" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#1a1c21]">{prov.name}</p>
                        <p className="text-xs text-[#434655]">{prov.phone || "No phone"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-xs text-[#434655]">{prov.category}</td>
                  <td className="py-3 pr-4 text-xs text-[#434655]">
                    {prov.address ? `${prov.address}, ` : ""}
                    {prov.city || "Nigeria"}
                  </td>
                  <td className="py-3 pr-4 text-xs text-[#434655]">
                    {prov.facilities.length > 0 ? prov.facilities.join(", ") : "Standard"}
                  </td>
                  <td className="py-3 pr-4">
                    <StatusBadge
                      label={prov.is_verified ? "Verified" : "Suspended / Pending"}
                      tone={prov.is_verified ? "success" : "danger"}
                    />
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => toggleVerification(prov)}
                      className={`inline-flex items-center gap-1 rounded px-2.5 py-1.5 text-xs font-semibold ${
                        prov.is_verified
                          ? "border border-[#ba1a1a]/30 bg-[#fdecea] text-[#ba1a1a]"
                          : "bg-[#2e7d32] text-white"
                      }`}
                    >
                      {prov.is_verified ? (
                        <>
                          <ShieldOff className="h-3.5 w-3.5" aria-hidden="true" />
                          Suspend
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Approve
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
              {providers.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-xs text-[#434655]">
                    No providers loaded from FastAPI yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </PanelCard>
    </div>
  );
}
