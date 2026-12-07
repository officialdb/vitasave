export const ACCESS_TOKEN_COOKIE = "vs_access_token";
export const REFRESH_TOKEN_COOKIE = "vs_refresh_token";
export const USER_META_COOKIE = "vs_user_meta";
export const PREVIEW_COOKIE = "vs_preview_mode";

export function getFastApiBaseUrl(): string {
  const raw = process.env.VITASAVE_API_BASE_URL || "http://127.0.0.1:8000/api/v1";
  return raw.replace(/\/+$/, "");
}

/**
 * Development preview mode is strictly disabled in production builds unless
 * explicitly allowed in non-production environments via NEXT_PUBLIC_ENABLE_DEV_PREVIEW=true.
 */
export function isDevPreviewAvailable(): boolean {
  return process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_ENABLE_DEV_PREVIEW === "true";
}
