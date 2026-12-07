"use client";

import React, { useEffect, useRef } from "react";

export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof window.IntersectionObserver === "undefined") {
      el.dataset.reveal = "visible";
      return;
    }

    const rect = el.getBoundingClientRect();
    const isAlreadyInView = rect.top <= window.innerHeight * 0.94;
    if (isAlreadyInView) {
      el.dataset.reveal = "visible";
      return;
    }

    el.dataset.reveal = "pending";

    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.reveal = "visible";
            observer.unobserve(el);
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -12px 0px",
      },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`vs-scroll-reveal ${className}`}
    >
      {children}
    </div>
  );
}
