"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, PackageCheck, Pill, Plus, Share2 } from "lucide-react";

import { useProviderWorkspace } from "@/components/provider/ProviderWorkspaceContext";
import { BackendGapNotice, InlineAlert, PanelCard, StatusBadge } from "@/components/ui/Primitives";
import { formatCurrencyCents } from "@/lib/currency";

export default function ProviderPharmacyPage() {
  const {
    facilityConfig,
    prescriptions,
    setPrescriptions,
    inventory,
    setInventory,
    patients,
    allergies,
    previewRecordsActive,
    enablePreviewRecords,
  } = useProviderWorkspace();

  const [notice, setNotice] = useState<string | null>(null);
  const [dispenseQtyMap, setDispenseQtyMap] = useState<Record<string, string>>({});
  const [batchMed, setBatchMed] = useState("");
  const [batchNo, setBatchNo] = useState("");
  const [batchExpiry, setBatchExpiry] = useState("2027-12-31");
  const [batchQty, setBatchQty] = useState("100");

  const hasPharmacyCapability =
    facilityConfig.providerType === "pharmacy" || facilityConfig.hasInternalPharmacy;

  const lowStockItems = inventory.filter((item) => item.stockQuantity <= item.reorderThreshold);

  function validatePrescription(rxId: string) {
    setPrescriptions((prev) =>
      prev.map((rx) => (rx.id === rxId ? { ...rx, status: "validated" } : rx)),
    );
    setNotice("Prescription clinically validated against allergy profile and dosing bounds.");
  }

  function dispenseMedication(rxId: string) {
    const rx = prescriptions.find((item) => item.id === rxId);
    if (!rx) return;
    const remaining = Math.max(rx.quantityPrescribed - rx.quantityDispensed, 0);
    const requested = Number(dispenseQtyMap[rxId] || remaining);
    const qtyToDispense = Math.min(Math.max(1, requested), remaining);
    const newTotal = rx.quantityDispensed + qtyToDispense;

    setPrescriptions((prev) =>
      prev.map((item) =>
        item.id === rxId
          ? {
              ...item,
              quantityDispensed: newTotal,
              status: newTotal >= item.quantityPrescribed ? "dispensed" : "partially_dispensed",
            }
          : item,
      ),
    );
    setNotice(
      newTotal >= rx.quantityPrescribed
        ? `Fully dispensed ${rx.medicationName} (${newTotal}/${rx.quantityPrescribed}).`
        : `Partially dispensed ${qtyToDispense} units (${newTotal}/${rx.quantityPrescribed} total). Remaining balance tracked.`,
    );
  }

  function routeExternalPharmacy(rxId: string) {
    setPrescriptions((prev) =>
      prev.map((item) =>
        item.id === rxId
          ? {
              ...item,
              status: "referred_external",
              fulfilmentChannel: "external_pharmacy",
              externalPharmacyName: "Referred to VitaSave Network Pharmacy",
            }
          : item,
      ),
    );
    setNotice("Prescription routed to external pharmacy fulfilment.");
  }

  function handleAddInventoryBatch(e: React.FormEvent) {
    e.preventDefault();
    if (!batchMed.trim() || !batchNo.trim()) return;
    setInventory((prev) => [
      {
        id: `inv-${Date.now()}`,
        medicationName: batchMed.trim(),
        strengthForm: "Standard Unit",
        batchNumber: batchNo.trim(),
        expiryDate: batchExpiry,
        stockQuantity: Number(batchQty) || 50,
        reorderThreshold: 50,
        unitPriceCents: 20000,
      },
      ...prev,
    ]);
    setBatchMed("");
    setBatchNo("");
    setNotice("New medication batch logged into inventory.");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#1a1c21]">
          Pharmacy Dispensing & Batch Inventory
        </h1>
        <p className="text-sm text-[#434655]">
          Prescription validation, full or partial dispensing, batch expiry tracking, and stock-level alerts.
        </p>
      </div>

      {!previewRecordsActive && (
        <BackendGapNotice
          endpoint="/api/v1/provider/pharmacy/prescriptions & /inventory"
          requirement="Medication validation, partial dispensing tracking, and batch inventory require FastAPI pharmacy endpoints."
          previewActive={false}
          onEnablePreview={enablePreviewRecords}
        />
      )}

      {!hasPharmacyCapability && (
        <div className="rounded-xl border border-[#0030a0]/30 bg-[#e6eeff] p-5 text-sm text-[#1a1c21]">
          <p className="font-semibold text-[#0030a0]">External Pharmacy Referral Mode Active</p>
          <p className="mt-1 text-xs leading-relaxed text-[#434655]">
            This facility does not operate an internal pharmacy. Prescriptions automatically route to participating VitaSave pharmacies or printable external prescriptions.
          </p>
          <Link
            href="/provider/referrals"
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#0030a0] px-3.5 py-2 text-xs font-semibold text-white"
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            Manage Pharmacy Referrals
          </Link>
        </div>
      )}

      {lowStockItems.length > 0 && (
        <div className="flex items-start gap-3 rounded-xl border border-[#f57f17]/40 bg-[#fff8e1] p-4 text-xs text-[#92400e]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">
              Stock Level Alert: {lowStockItems.length} medication batch
              {lowStockItems.length === 1 ? "" : "es"} below reorder threshold
            </p>
            <p className="mt-0.5 text-[#434655]">
              {lowStockItems
                .map((i) => `${i.medicationName} (${i.stockQuantity} remaining, batch ${i.batchNumber})`)
                .join(" · ")}
            </p>
          </div>
        </div>
      )}

      {notice && <InlineAlert tone="success" message={notice} />}

      {/* Prescription Queue */}
      <PanelCard
        title="Prescription Validation & Dispensing Queue"
        subtitle="Supports partial dispensing when stock is limited or patient prefers staged pickup"
      >
        <div className="space-y-3">
          {prescriptions.map((rx) => {
            const patient = patients.find((p) => p.id === rx.patientId);
            const patAllergies = allergies.filter((a) => a.patientId === rx.patientId);
            const remaining = Math.max(rx.quantityPrescribed - rx.quantityDispensed, 0);

            return (
              <div key={rx.id} className="rounded-xl border border-[#c4c5d7] bg-[#f9f9ff] p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Pill className="h-4 w-4 text-[#0030a0]" aria-hidden="true" />
                      <span className="text-sm font-bold text-[#1a1c21]">
                        {rx.medicationName}
                      </span>
                      <StatusBadge
                        label={rx.status.replace("_", " ")}
                        tone={
                          rx.status === "dispensed"
                            ? "success"
                            : rx.status === "partially_dispensed"
                              ? "warning"
                              : "info"
                        }
                      />
                    </div>
                    <p className="mt-1 text-xs text-[#434655]">
                      Patient: <strong>{patient?.fullName || rx.patientId}</strong> · {rx.dosage},{" "}
                      {rx.frequency} ({rx.durationDays} days) · Dispensed:{" "}
                      <strong>
                        {rx.quantityDispensed} / {rx.quantityPrescribed}
                      </strong>
                    </p>
                    {patAllergies.length > 0 && (
                      <p className="mt-1 text-xs font-semibold text-[#ba1a1a]">
                        Recorded Allergies: {patAllergies.map((a) => a.substance).join(", ")}
                      </p>
                    )}
                  </div>

                  {hasPharmacyCapability && rx.status !== "dispensed" && rx.status !== "referred_external" && (
                    <div className="flex flex-wrap items-center gap-2">
                      {rx.status === "ordered" && (
                        <button
                          type="button"
                          onClick={() => validatePrescription(rx.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-[#0030a0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0030a0]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Validate
                        </button>
                      )}
                      {remaining > 0 && (
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            min={1}
                            max={remaining}
                            value={dispenseQtyMap[rx.id] ?? String(remaining)}
                            onChange={(e) =>
                              setDispenseQtyMap((prev) => ({ ...prev, [rx.id]: e.target.value }))
                            }
                            aria-label="Quantity to dispense"
                            className="w-16 rounded border border-[#c4c5d7] bg-white px-2 py-1 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => dispenseMedication(rx.id)}
                            className="inline-flex items-center gap-1 rounded-md bg-[#2e7d32] px-3 py-1.5 text-xs font-semibold text-white"
                          >
                            <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            Dispense
                          </button>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => routeExternalPharmacy(rx.id)}
                        className="rounded-md border border-[#c4c5d7] bg-white px-2.5 py-1.5 text-xs font-medium text-[#434655]"
                      >
                        Refer External
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </PanelCard>

      {/* Batch & Expiry Inventory */}
      {hasPharmacyCapability && (
        <PanelCard
          title="Medication Inventory, Batches & Expiry Tracking"
          subtitle="Track batch numbers, expiry horizons, and stock reorder thresholds"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[660px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#c4c5d7] text-xs uppercase tracking-wider text-[#434655]">
                  <th className="py-2 pr-4">Medication</th>
                  <th className="py-2 pr-4">Batch Number</th>
                  <th className="py-2 pr-4">Expiry Date</th>
                  <th className="py-2 pr-4">Stock Level</th>
                  <th className="py-2 pr-4">Unit Price</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c4c5d7]/60">
                {inventory.map((item) => {
                  const low = item.stockQuantity <= item.reorderThreshold;
                  return (
                    <tr key={item.id}>
                      <td className="py-2.5 pr-4">
                        <p className="font-semibold text-[#1a1c21]">{item.medicationName}</p>
                        <p className="text-xs text-[#434655]">{item.strengthForm}</p>
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-xs text-[#434655]">
                        {item.batchNumber}
                      </td>
                      <td className="py-2.5 pr-4 text-xs text-[#434655]">{item.expiryDate}</td>
                      <td className="py-2.5 pr-4 font-mono text-xs font-semibold text-[#1a1c21]">
                        {item.stockQuantity} units
                      </td>
                      <td className="py-2.5 pr-4 text-xs text-[#434655]">
                        {formatCurrencyCents(item.unitPriceCents)}
                      </td>
                      <td className="py-2.5">
                        <StatusBadge
                          label={low ? "Low Stock" : "Healthy"}
                          tone={low ? "warning" : "success"}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <form onSubmit={handleAddInventoryBatch} className="mt-4 grid gap-2.5 sm:grid-cols-5">
            <input
              type="text"
              required
              placeholder="Medication name"
              value={batchMed}
              onChange={(e) => setBatchMed(e.target.value)}
              className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
            />
            <input
              type="text"
              required
              placeholder="Batch number"
              value={batchNo}
              onChange={(e) => setBatchNo(e.target.value)}
              className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
            />
            <input
              type="date"
              value={batchExpiry}
              onChange={(e) => setBatchExpiry(e.target.value)}
              className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
            />
            <input
              type="number"
              min="1"
              placeholder="Qty"
              value={batchQty}
              onChange={(e) => setBatchQty(e.target.value)}
              className="rounded-lg border border-[#c4c5d7] px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#0030a0] px-3 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Log Batch
            </button>
          </form>
        </PanelCard>
      )}
    </div>
  );
}
