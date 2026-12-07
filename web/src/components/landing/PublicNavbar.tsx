"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu, ShieldPlus, X } from "lucide-react";

export interface PublicNavItem {
  label: string;
  href: string;
}

export const PUBLIC_NAV_ITEMS: PublicNavItem[] = [
  { label: "Challenges", href: "/challenges" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "For Patients", href: "/for-patients" },
  { label: "For Providers", href: "/for-providers" },
  { label: "FAQ", href: "/faq" },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const previousOverflowRef = useRef<string>("");

  const restoreBodyScroll = useCallback(() => {
    document.body.style.overflow = previousOverflowRef.current;
  }, []);

  const closeMenu = useCallback(
    (restoreFocus = false) => {
      restoreBodyScroll();
      setIsOpen(false);
      if (restoreFocus) {
        requestAnimationFrame(() => {
          toggleButtonRef.current?.focus();
        });
      }
    },
    [restoreBodyScroll],
  );

  useEffect(() => {
    if (!isOpen) return;

    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key === "Tab" && mobileMenuRef.current) {
        const menuFocusables = Array.from(
          mobileMenuRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        const focusCycle = [toggleButtonRef.current, ...menuFocusables].filter(
          (el): el is HTMLElement => el !== null,
        );
        if (focusCycle.length === 0) return;

        const first = focusCycle[0];
        const last = focusCycle[focusCycle.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        closeMenu(false);
      }
    };

    const handlePopState = () => {
      closeMenu(false);
    };

    const mediaQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(min-width: 1024px)")
        : null;
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeMenu(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    window.addEventListener("popstate", handlePopState);
    mediaQuery?.addEventListener?.("change", handleMediaChange);

    return () => {
      document.body.style.overflow = previousOverflowRef.current;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("popstate", handlePopState);
      mediaQuery?.removeEventListener?.("change", handleMediaChange);
    };
  }, [isOpen, closeMenu]);

  function handleNavLinkClick() {
    restoreBodyScroll();
    setIsOpen(false);
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#0030a0] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-md"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-50 border-b border-[#e2e4f0]/80 bg-[#f9f9ff]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            onClick={handleNavLinkClick}
            className="flex shrink-0 items-center gap-2.5 rounded-xl py-1 text-[#0030a0]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0030a0] text-white shadow-xs">
              <ShieldPlus className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xl font-bold tracking-tight">VitaSave</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 xl:gap-8 lg:flex">
            {PUBLIC_NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm transition-colors ${
                    isActive
                      ? "bg-[#eef2ff] font-semibold text-[#0030a0]"
                      : "font-medium text-[#434655] hover:text-[#0030a0]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Link
              href="/provider/login"
              className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-[#0030a0] transition-colors hover:bg-[#e6eeff]"
            >
              Provider Portal
            </Link>
            <Link
              href="/#get-started"
              className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full bg-[#0030a0] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf]"
            >
              Get Started
            </Link>
          </div>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => (isOpen ? closeMenu(false) : setIsOpen(true))}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e2e4f0] bg-white text-[#1a1c21] shadow-xs transition-colors hover:bg-[#f3f3fa] lg:hidden"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {isOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => closeMenu(false)}
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-[#1a1c21]/35 lg:hidden"
          />
          <div
            ref={mobileMenuRef}
            id="mobile-navigation-menu"
            role="dialog"
            aria-label="Mobile navigation"
            className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-[#e2e4f0] bg-[#f9f9ff] px-4 pt-4 pb-6 shadow-xl sm:px-6 lg:hidden"
          >
            <nav aria-label="Mobile links" className="divide-y divide-[#e8e7ef]">
              {PUBLIC_NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={handleNavLinkClick}
                    className={`flex min-h-[48px] items-center justify-between rounded-2xl px-3.5 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-[#e6eeff] font-semibold text-[#0030a0]"
                        : "text-[#1a1c21] hover:bg-[#e6eeff]/70 hover:text-[#0030a0]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-4 w-4 text-[#434655]" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-5 flex flex-col gap-3 border-t border-[#e2e4f0] pt-5 sm:flex-row">
              <Link
                href="/#get-started"
                onClick={handleNavLinkClick}
                className="flex min-h-[48px] flex-1 items-center justify-center rounded-full bg-[#0030a0] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf]"
              >
                Get Started
              </Link>
              <Link
                href="/provider/login"
                onClick={handleNavLinkClick}
                className="flex min-h-[48px] flex-1 items-center justify-center rounded-full border border-[#e2e4f0] bg-white px-4 py-3 text-sm font-semibold text-[#0030a0] transition-colors hover:bg-[#e6eeff]"
              >
                Provider Portal Sign In
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
}
