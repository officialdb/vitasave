import React from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { ProviderShellClient } from "@/components/provider/ProviderShellClient";
import { ProviderWorkspaceProvider } from "@/components/provider/ProviderWorkspaceContext";
import { getServerSessionUser } from "@/lib/auth/server";
import { isDevPreviewAvailable, PREVIEW_COOKIE } from "@/lib/config";
import { hasProviderPortalAccess } from "@/lib/rbac";

export default async function ProviderWorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const previewCookie = cookieStore.get(PREVIEW_COOKIE)?.value;
  const isPreviewMode = previewCookie === "provider" && isDevPreviewAvailable();

  const user = await getServerSessionUser();
  if (!user) {
    redirect("/provider/login");
  }

  if (!isPreviewMode && !hasProviderPortalAccess(user, false)) {
    redirect("/provider/login");
  }

  return (
    <ProviderWorkspaceProvider user={user} isPreviewMode={isPreviewMode}>
      <ProviderShellClient>{children}</ProviderShellClient>
    </ProviderWorkspaceProvider>
  );
}
