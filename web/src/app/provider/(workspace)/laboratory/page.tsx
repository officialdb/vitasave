"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, FlaskConical, Microscope, Share2 } from "lucide-react";

import { useProviderWorkspace } from "@/components/provider/ProviderWorkspaceContext";
import { BackendGapNotice, InlineAlert, PanelCard, StatusBadge } from "@/components/ui/Primitives";
import { formatDateTime } from "@/lib/currency";
import { createSampleBarcode } from "@/lib/ids";
import type { LabOrderRecord } from "@/types/ehr";

export default function ProviderLaboratoryPage() {
  const {
    user,
    facilityConfig,
    labOrders,
    setLabOrders,
    patients,
    previewRecordsActive,
    enablePreviewRecords,
  } = useProviderWorkspace();

  const [notice, setNotice] = useState<string | null>(null);
  const [editingResultId, setEditingResultId] = useState<string | null>(null);
  const [resultText, setResultText] = useState("");
  const [abnormalFlag, setAbnormalFlag] = useState<NonNullable<LabOrderRecord["abnormalFlag"]>>("normal");

  const hasLabCapability =
    facilityConfig.providerType === "laboratory" || facilityConfig.hasInternalLab;

  function collectSample(orderId: string) {
    const barcode = createSampleBarcode();
    setLabOrders((prev) =>
      prev.map((l) =>
        l.id === orderId
          ? {
              ...l,
              status: "sample_collected",
              sampleBarcode: barcode,
              assignedTechnician: user.full_name || "Lab Technician",
            }
          : l,
      ),
    );
    setNotice(`Sample collected and assigned barcode ${barcode}.`);
  }

  function startProcessing(orderId: string) {
    setLabOrders((prev) =>
      prev.map((l) => (l.id === orderId ? { ...l, status: "processing" } : l)),
    );
    setNotice("Sample moved to laboratory processing bench.");
  }

  function saveResultForApproval(e: React.FormEvent) {
    e.preventDefault();
    if (!editingResultId || !resultText.trim()) return;
    setLabOrders((prev) =>
      prev.map((l) =>
        l.id === editingResultId
          ? {
              ...l,
              status: "pending_approval",
              resultSummary: resultText.trim(),
              abnormalFlag,
              reportUrl: `internal://reports/${l.id}.pdf`,
            }
          : l,
      ),
    );
    setEditingResultId(null);
    setResultText("");
    setNotice("Results recorded and queued for supervisor review and sign-off.");
  }

  function approveAndDeliver(orderId: string) {
    const now = new Date().toISOString();
    setLabOrders((prev) =>
      prev.map((l) =>
        l.id === orderId
          ? {
              ...l,
              status: "approved",
              approvedBy: user.full_name || user.email,
              approvedAt: now,
            }
          : l,
      ),
    );
    setNotice(
      "Laboratory result approved and delivered electronically to authorized requesting providers.",
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#1a1c21]">Laboratory Operations & Diagnostics</h1>
        <p className="text-sm text-[#434655]">
          Sample collection, barcode tracking, technician assignment, result recording, supervisor approval, and report delivery.
        </p>
      </div>

      {!previewRecordsActive && (
        <BackendGapNotice
          endpoint="/api/v1/provider/lab/orders"
          requirement="Internal laboratory workflows, sample tracking, and approved report delivery require FastAPI diagnostic order extensions."
          previewActive={false}
          onEnablePreview={enablePreviewRecords}
        />
      )}

      {!hasLabCapability && (
        <div className="rounded-xl border border-[#0030a0]/30 bg-[#e6eeff] p-5 text-sm text-[#1a1c21]">
          <p className="font-semibold text-[#0030a0]">
            External Laboratory Referral Mode Active
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#434655]">
            This facility is configured without an internal laboratory. Diagnostic orders route to verified VitaSave laboratories or external providers via the Referral Network.
          </p>
          <Link
            href="/provider/referrals"
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#0030a0] px-3.5 py-2 text-xs font-semibold text-white"
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            Manage External Lab Referrals
          </Link>
        </div>
      )}

      {notice && <InlineAlert tone="success" message={notice} />}

      <PanelCard
        title="Laboratory Worklist & Sample Lifecycle"
        subtitle={`${labOrders.length} diagnostic orders across internal processing and referral channels`}
      >
        <div className="space-y-3">
          {labOrders.map((order) => {
            const patient = patients.find((p) => p.id === order.patientId);
            return (
              <div key={order.id} className="rounded-xl border border-[#c4c5d7] bg-[#f9f9ff] p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <FlaskConical className="h-4 w-4 text-[#0030a0]" aria-hidden="true" />
                      <span className="text-sm font-bold text-[#1a1c21]">{order.testName}</span>
                      <span className="font-mono text-xs text-[#434655]">{order.testCode}</span>
                      <StatusBadge
                        label={order.priority.toUpperCase()}
                        tone={order.priority === "urgent" || order.priority === "stat" ? "danger" : "neutral"}
                      />
                      <StatusBadge
                        label={order.status.replace("_", " ")}
                        tone={
                          order.status === "approved"
                            ? "success"
                            : order.status === "referred_external"
                              ? "info"
                              : "warning"
                        }
                      />
                    </div>
                    <p className="mt-1 text-xs text-[#434655]">
                      Patient: <strong>{patient?.fullName || order.patientId}</strong> · Sample:{" "}
                      {order.sampleType}{" "}
                      {order.sampleBarcode ? `· Barcode: ${order.sampleBarcode}` : ""} · Assigned:{" "}
                      {order.assignedTechnician || "Unassigned"}
                    </p>
                    {order.resultSummary && (
                      <p className="mt-2 rounded border border-[#c4c5d7] bg-white px-3 py-2 text-xs text-[#1a1c21]">
                        <strong>Result:</strong> {order.resultSummary}{" "}
                        {order.approvedBy ? `— Approved by ${order.approvedBy} (${formatDateTime(order.approvedAt)})` : ""}
                      </p>
                    )}
                  </div>

                  {hasLabCapability && order.fulfilmentChannel === "internal_lab" && (
                    <div className="flex flex-wrap gap-2">
                      {order.status === "ordered" && (
                        <button
                          type="button"
                          onClick={() => collectSample(order.id)}
                          className="rounded-md bg-[#0030a0] px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Collect Sample
                        </button>
                      )}
                      {order.status === "sample_collected" && (
                        <button
                          type="button"
                          onClick={() => startProcessing(order.id)}
                          className="inline-flex items-center gap-1 rounded-md bg-[#0030a0] px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          <Microscope className="h-3.5 w-3.5" aria-hidden="true" />
                          Process Test
                        </button>
                      )}
                      {order.status === "processing" && (
                        <button
                          type="button"
                          onClick={() => setEditingResultId(order.id)}
                          className="rounded-md border border-[#0030a0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0030a0]"
                        >
                          Enter Results
                        </button>
                      )}
                      {order.status === "pending_approval" && (
                        <button
                          type="button"
                          onClick={() => approveAndDeliver(order.id)}
                          className="inline-flex items-center gap-1 rounded-md bg-[#2e7d32] px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Approve & Deliver
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {editingResultId === order.id && (
                  <form
                    onSubmit={saveResultForApproval}
                    className="mt-3 grid gap-2.5 rounded-lg border border-[#0030a0]/30 bg-white p-3 sm:grid-cols-4"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Measured values & lab commentary"
                      value={resultText}
                      onChange={(e) => setResultText(e.target.value)}
                      className="sm:col-span-2 rounded border border-[#c4c5d7] px-3 py-1.5 text-xs"
                    />
                    <select
                      value={abnormalFlag}
                      onChange={(e) =>
                        setAbnormalFlag(e.target.value as NonNullable<LabOrderRecord["abnormalFlag"]>)
                      }
                      className="rounded border border-[#c4c5d7] px-3 py-1.5 text-xs"
                    >
                      <option value="normal">Normal</option>
                      <option value="high">High</option>
                      <option value="low">Low</option>
                      <option value="critical">Critical</option>
                    </select>
                    <button
                      type="submit"
                      className="rounded bg-[#0030a0] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Submit for Review
                    </button>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      </PanelCard>
    </div>
  );
}
