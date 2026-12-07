"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, X } from "lucide-react";

import { VitaSaveLogo, VitaSaveMark } from "@/components/brand/VitaSaveLogo";

import { DevPreviewBanner } from "@/components/ui/Primitives";
import { sessionApi } from "@/lib/api/endpoints";
import type { UserRead } from "@/types/api";

export interface SidebarNavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
}

export function WorkspaceShell({
  portalTitle,
  portalSubtitle,
  homeHref,
  loginHref,
  user,
  isPreviewMode,
  navItems,
  headerContext,
  headerActions,
  children,
}: {
  portalTitle: string;
  portalSubtitle: string;
  homeHref: string;
  loginHref: string;
  user: UserRead;
  isPreviewMode?: boolean;
  navItems: SidebarNavItem[];
  headerContext?: React.ReactNode;
  headerActions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  async function handleSignOut() {
    await sessionApi.logout();
    router.push(loginHref);
    router.refresh();
  }

  const portalSuffix = portalTitle.startsWith("VitaSave ")
    ? portalTitle.slice("VitaSave ".length)
    : undefined;
  const usesVitaSaveBrand = portalTitle === "VitaSave" || Boolean(portalSuffix);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white">
      <div>
        <div className="flex h-16 items-center border-b border-[#c4c5d7]/70 px-5">
          <Link
            href={homeHref}
            aria-label={`${portalTitle}: ${portalSubtitle}`}
            className="group flex items-center rounded-lg py-0.5"
          >
            {usesVitaSaveBrand ? (
              <VitaSaveLogo
                size="sm"
                markClassName="h-8 w-8"
                suffix={portalSuffix}
                subtitle={portalSubtitle}
              />
            ) : (
              <span className="flex items-center gap-2.5">
                <VitaSaveMark className="h-8 w-8 shrink-0" />
                <span className="flex flex-col">
                  <span className="text-sm font-bold leading-tight text-[#0030a0]">{portalTitle}</span>
                  <span className="text-[11px] font-medium text-[#434655]">{portalSubtitle}</span>
                </span>
              </span>
            )}
          </Link>
        </div>

        <nav aria-label={`${portalTitle} navigation`} className="space-y-1 p-3">
          {navItems.map((item) => {
            const active =
              item.href === homeHref
                ? pathname === homeHref
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[42px] items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#e6eeff] font-semibold text-[#0030a0]"
                    : "text-[#434655] hover:bg-[#f3f3fa] hover:text-[#1a1c21]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span className="rounded-full bg-[#f3f3fa] px-2 py-0.5 text-[11px] font-semibold text-[#434655]">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#c4c5d7]/70 p-4">
        <div className="rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] p-3">
          <p className="truncate text-sm font-semibold text-[#1a1c21]">
            {user.full_name || user.email}
          </p>
          <p className="truncate text-xs text-[#434655]">{user.email}</p>
          <p className="mt-1 inline-block rounded bg-[#e6eeff] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0030a0]">
            {user.role}
          </p>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="mt-3 flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-[#c4c5d7] bg-white px-3 py-2 text-xs font-semibold text-[#434655] transition-colors hover:bg-[#fdecea] hover:text-[#ba1a1a]"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#f9f9ff]">
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-[#c4c5d7]">
        {sidebarContent}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        {isPreviewMode && <DevPreviewBanner onExitPreview={handleSignOut} />}

        <header className="sticky top-0 z-30 flex min-h-[64px] flex-wrap items-center justify-between gap-3 border-b border-[#c4c5d7] bg-white/95 px-4 py-2 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close workspace menu" : "Open workspace menu"}
              aria-expanded={mobileOpen}
              aria-controls="workspace-mobile-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#c4c5d7] bg-white text-[#1a1c21] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
            <div>{headerContext}</div>
          </div>

          {headerActions && <div className="flex flex-wrap items-center gap-2">{headerActions}</div>}
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#1a1c21]/40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            id="workspace-mobile-drawer"
            role="dialog"
            aria-label="Workspace menu"
            className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-[#c4c5d7] bg-white shadow-xl"
          >
            {sidebarContent}
          </div>
        </div>
      )}
    </div>
  );
}
