import React from "react";
import { AlertTriangle, CheckCircle2, Info, ShieldAlert } from "lucide-react";

export type BadgeTone = "neutral" | "info" | "success" | "warning" | "danger" | "accent";

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "bg-[#f3f3fa] text-[#434655] border-[#c4c5d7]",
  info: "bg-[#e6eeff] text-[#0030a0] border-[#0030a0]/20",
  success: "bg-[#e8f5e9] text-[#2e7d32] border-[#2e7d32]/20",
  warning: "bg-[#fff8e1] text-[#b45309] border-[#f57f17]/30",
  danger: "bg-[#fdecea] text-[#ba1a1a] border-[#ba1a1a]/25",
  accent: "bg-[#c7f32c]/25 text-[#3e4e00] border-[#516600]/30",
};

export function StatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: BadgeTone;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5 ${TONE_CLASSES[tone]}`}
    >
      {label}
    </span>
  );
}

export function PanelCard({
  title,
  subtitle,
  actions,
  children,
  className = "",
}: {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-xl border border-[#c4c5d7] bg-white p-5 ${className}`}
    >
      {(title || actions) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && (
              <h2 className="text-base font-semibold tracking-tight text-[#1a1c21]">{title}</h2>
            )}
            {subtitle && <p className="mt-0.5 text-sm text-[#434655]">{subtitle}</p>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export function BackendGapNotice({
  endpoint,
  requirement,
  previewActive,
  onEnablePreview,
}: {
  endpoint: string;
  requirement: string;
  previewActive?: boolean;
  onEnablePreview?: () => void;
}) {
  return (
    <div
      role="status"
      className="rounded-xl border border-[#f57f17]/40 bg-[#fff8e1] p-4 text-sm text-[#1a1c21]"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#b45309]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[#92400e]">
              FastAPI Backend Extension Required ({endpoint})
            </p>
            <p className="mt-1 text-[#434655] leading-relaxed">{requirement}</p>
            {previewActive && (
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-[#0030a0]">
                Development Preview Active: Displaying non-production preview records below. Changes are not persisted to FastAPI.
              </p>
            )}
          </div>
        </div>
        {onEnablePreview && !previewActive && (
          <button
            type="button"
            onClick={onEnablePreview}
            className="rounded-lg border border-[#b45309]/40 bg-white px-3 py-1.5 text-xs font-semibold text-[#92400e] hover:bg-[#fffdf6]"
          >
            Load Development Preview
          </button>
        )}
      </div>
    </div>
  );
}

export function DevPreviewBanner({ onExitPreview }: { onExitPreview?: () => void }) {
  return (
    <div
      role="region"
      aria-label="Development preview notice"
      className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f57f17]/30 bg-[#fff8e1] px-4 py-2 text-xs text-[#92400e]"
    >
      <div className="flex items-center gap-2 font-medium">
        <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          <strong>Development Preview Mode:</strong> Simulated HMS/EHR and Admin datasets are active for unimplemented FastAPI extension routes. Existing FastAPI routes remain live.
        </span>
      </div>
      {onExitPreview && (
        <button
          type="button"
          onClick={onExitPreview}
          className="rounded border border-[#92400e]/30 bg-white px-2.5 py-1 font-semibold hover:bg-[#fffbeb]"
        >
          Return to Live Backend Mode
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-dashed border-[#c4c5d7] bg-[#f3f3fa]/50 px-6 py-10 text-center">
      <Info className="mx-auto h-7 w-7 text-[#434655]" aria-hidden="true" />
      <h3 className="mt-3 text-sm font-semibold text-[#1a1c21]">{title}</h3>
      <p className="mx-auto mt-1 max-w-md text-sm text-[#434655]">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function InlineAlert({
  tone,
  title,
  message,
}: {
  tone: "success" | "error" | "info";
  title?: string;
  message: string;
}) {
  const styles =
    tone === "success"
      ? "border-[#2e7d32]/30 bg-[#e8f5e9] text-[#1b5e20]"
      : tone === "error"
        ? "border-[#ba1a1a]/30 bg-[#fdecea] text-[#7f1d1d]"
        : "border-[#0030a0]/25 bg-[#e6eeff] text-[#0030a0]";

  return (
    <div role="alert" className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm ${styles}`}>
      {tone === "success" ? (
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      ) : tone === "error" ? (
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <p>{message}</p>
      </div>
    </div>
  );
}
