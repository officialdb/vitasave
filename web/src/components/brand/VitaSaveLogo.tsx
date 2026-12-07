"use client";

import React, { useId } from "react";

export type VitaSaveLogoSize = "sm" | "md" | "lg";
export type VitaSaveLogoTone = "default" | "inverse";

const MARK_SIZE_CLASSES: Record<VitaSaveLogoSize, string> = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
  lg: "h-11 w-11",
};

const WORDMARK_SIZE_CLASSES: Record<VitaSaveLogoSize, string> = {
  sm: "text-[1.1875rem]",
  md: "text-[1.375rem] sm:text-[1.4375rem]",
  lg: "text-[1.625rem]",
};

/**
 * Bespoke VitaSave emblem combining a sculpted protective shield,
 * an architectural "V" monogram, and an electric-lime care cross.
 */
export function VitaSaveMark({ className = "h-9 w-9" }: { className?: string }) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const shieldGradId = `vs-shield-${safeId}`;
  const sheenGradId = `vs-sheen-${safeId}`;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={shieldGradId}
          x1="6"
          y1="3"
          x2="34"
          y2="37"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#144ce0" />
          <stop offset="52%" stopColor="#0030a0" />
          <stop offset="100%" stopColor="#002175" />
        </linearGradient>
        <linearGradient
          id={sheenGradId}
          x1="10"
          y1="3"
          x2="28"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        d="M 20 2.5 C 25.5 2.5 30.8 4.0 34.2 6.0 C 35.1 6.5 35.5 7.4 35.5 8.4 L 35.5 18.2 C 35.5 27.4 29.0 34.4 20 37.5 C 11.0 34.4 4.5 27.4 4.5 18.2 L 4.5 8.4 C 4.5 7.4 4.9 6.5 5.8 6.0 C 9.2 4.0 14.5 2.5 20 2.5 Z"
        fill={`url(#${shieldGradId})`}
      />

      <path
        d="M 20 3.2 C 15.0 3.2 10.2 4.6 7.0 6.4 C 6.2 6.9 5.8 7.6 5.8 8.5 L 5.8 18.2 C 5.8 20.8 6.4 23.2 7.3 25.3 C 11.4 17.0 19.6 10.0 34.2 8.2 C 34.1 7.6 33.7 7.0 33.0 6.5 C 29.8 4.6 25.0 3.2 20 3.2 Z"
        fill={`url(#${sheenGradId})`}
      />

      <path
        d="M 10.6 15.8 Q 10.13 15.0 11.1 15.0 L 13.6 15.0 Q 14.39 15.0 14.8 15.7 L 20 24.6 L 25.2 15.7 Q 25.61 15.0 26.4 15.0 L 28.9 15.0 Q 29.87 15.0 29.4 15.8 L 20.52 30.8 Q 20 31.68 19.48 30.8 Z"
        fill="#ffffff"
      />

      <rect x="18.6" y="7.4" width="2.8" height="8.8" rx="1" fill="#c7f32c" />
      <rect x="15.6" y="10.4" width="8.8" height="2.8" rx="1" fill="#c7f32c" />
    </svg>
  );
}

/**
 * Two-tone editorial serif "VitaSave" wordmark with unified accessible text.
 */
export function VitaSaveWordmark({
  tone = "default",
  className = "",
}: {
  tone?: VitaSaveLogoTone;
  className?: string;
}) {
  const isInverse = tone === "inverse";
  return (
    <span className={`font-serif font-semibold tracking-[-0.025em] leading-none ${className}`}>
      <span className="sr-only">VitaSave</span>
      <span aria-hidden="true">
        <span className={isInverse ? "text-white" : "text-[#1a1c21]"}>Vita</span>
        <span className={isInverse ? "text-[#c7f32c]" : "text-[#0030a0]"}>Save</span>
      </span>
    </span>
  );
}

/**
 * Full VitaSave brand lockup pairing the geometric shield-V mark
 * with the two-tone editorial Newsreader wordmark.
 */
export function VitaSaveLogo({
  size = "md",
  tone = "default",
  suffix,
  subtitle,
  markClassName,
  className = "",
}: {
  size?: VitaSaveLogoSize;
  tone?: VitaSaveLogoTone;
  suffix?: string;
  subtitle?: string;
  markClassName?: string;
  className?: string;
}) {
  const isInverse = tone === "inverse";
  const resolvedMarkSize = markClassName ?? MARK_SIZE_CLASSES[size];

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <VitaSaveMark
        className={`${resolvedMarkSize} shrink-0 transition-transform duration-200 group-hover:scale-[1.03]`}
      />
      <span className="flex flex-col leading-none">
        <span className="inline-flex items-center gap-1.5">
          <VitaSaveWordmark tone={tone} className={WORDMARK_SIZE_CLASSES[size]} />
          {suffix && (
            <span
              className={`rounded-md px-1.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider ${
                isInverse
                  ? "border border-white/25 bg-white/10 text-[#c7f32c]"
                  : "border border-[#dbe1ff] bg-[#eef2ff] text-[#0030a0]"
              }`}
            >
              {suffix}
            </span>
          )}
        </span>
        {subtitle && (
          <span
            className={`mt-1 font-sans text-[11px] font-medium leading-tight ${
              isInverse ? "text-[#dbe1ff]" : "text-[#434655]"
            }`}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
}
