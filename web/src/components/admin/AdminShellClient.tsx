"use client";

import React from "react";
import {
  Building2,
  Landmark,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";

import { WorkspaceShell, type SidebarNavItem } from "@/components/layout/WorkspaceShell";
import { StatusBadge } from "@/components/ui/Primitives";
import type { UserRead } from "@/types/api";

export function AdminShellClient({
  user,
  isPreviewMode,
  children,
}: {
  user: UserRead;
  isPreviewMode: boolean;
  children: React.ReactNode;
}) {
  const navItems: SidebarNavItem[] = [
    {
      label: "Overview",
      href: "/admin",
      icon: <LayoutDashboard className="h-4 w-4" aria-hidden="true" />,
    },
    {
      label: "User Management",
      href: "/admin/users",
      icon: <Users className="h-4 w-4" aria-hidden="true" />,
    },
    {
      label: "Provider Management",
      href: "/admin/providers",
      icon: <Building2 className="h-4 w-4" aria-hidden="true" />,
    },
    {
      label: "Financial & Ledger",
      href: "/admin/finance",
      icon: <Landmark className="h-4 w-4" aria-hidden="true" />,
    },
    {
      label: "Risk & Compliance",
      href: "/admin/compliance",
      icon: <ShieldCheck className="h-4 w-4" aria-hidden="true" />,
    },
    {
      label: "Platform Administration",
      href: "/admin/platform",
      icon: <Settings className="h-4 w-4" aria-hidden="true" />,
    },
  ];

  return (
    <WorkspaceShell
      portalTitle="VitaSave Admin"
      portalSubtitle="Internal Network Governance"
      homeHref="/admin"
      loginHref="/admin/login"
      user={user}
      isPreviewMode={isPreviewMode}
      navItems={navItems}
      headerContext={
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-[#1a1c21]">
            Internal Operations Console
          </span>
          <StatusBadge label={`Role: ${user.role}`} tone="info" />
          <StatusBadge label="Clinical Privacy Isolated" tone="success" />
        </div>
      }
    >
      {children}
    </WorkspaceShell>
  );
}
