import React from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { AdminShellClient } from "@/components/admin/AdminShellClient";
import { getServerSessionUser } from "@/lib/auth/server";
import { isDevPreviewAvailable, PREVIEW_COOKIE } from "@/lib/config";
import { hasAdminPortalAccess } from "@/lib/rbac";

export default async function AdminWorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const previewCookie = cookieStore.get(PREVIEW_COOKIE)?.value;
  const isPreviewMode = previewCookie === "admin" && isDevPreviewAvailable();

  const user = await getServerSessionUser();
  if (!user || !hasAdminPortalAccess(user)) {
    redirect("/admin/login");
  }

  return (
    <AdminShellClient user={user} isPreviewMode={isPreviewMode}>
      {children}
    </AdminShellClient>
  );
}
