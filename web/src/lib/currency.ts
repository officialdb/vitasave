/**
 * Display-only currency formatting helpers for backend-provided integer cents/kobo.
 * Authoritative financial calculations always occur in the FastAPI backend.
 */
export function formatCurrencyCents(amountCents: number | null | undefined, currencyCode = "NGN"): string {
  const safeCents = typeof amountCents === "number" && Number.isFinite(amountCents) ? amountCents : 0;
  const major = safeCents / 100;
  const code = (currencyCode || "NGN").toUpperCase();

  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: code,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(major);
  } catch {
    return `${code} ${major.toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return "Not recorded";
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleString("en-NG", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatShortDate(iso: string | null | undefined): string {
  if (!iso) return "Not set";
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString("en-NG", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
