import { cookies } from "next/headers";

import { ACCESS_TOKEN_COOKIE, getFastApiBaseUrl, REFRESH_TOKEN_COOKIE, USER_META_COOKIE } from "@/lib/config";
import { decodeUserMetaCookie } from "@/lib/auth/cookies";
import type { UserRead } from "@/types/api";

export async function getServerSessionUser(): Promise<UserRead | null> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;
  const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;

  if (!accessToken && !refreshToken) {
    return null;
  }

  if (accessToken) {
    try {
      const res = await fetch(`${getFastApiBaseUrl()}/users/me`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      });
      if (res.ok) {
        return (await res.json()) as UserRead;
      }
    } catch {
      // Backend unreachable; fall back strictly to signed/httpOnly metadata only for display while marking backend offline
    }
  }

  const meta = decodeUserMetaCookie(cookieStore.get(USER_META_COOKIE)?.value);
  if (meta && meta.id && meta.email && meta.role) {
    return {
      id: meta.id,
      email: meta.email,
      full_name: meta.full_name ?? null,
      phone_number: meta.phone_number ?? null,
      role: meta.role,
      is_active: meta.is_active ?? true,
      is_verified: meta.is_verified ?? false,
      created_at: "",
      updated_at: "",
      provider_id: meta.provider_id ?? null,
      branch_id: meta.branch_id ?? null,
    };
  }

  return null;
}
