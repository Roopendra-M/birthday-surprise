"use client";

/**
 * VisitorTracker — fires ONE silent POST to /api/track when
 * the site is first opened in this browser session.
 *
 * Uses sessionStorage so it only pings once per tab open,
 * not on every page navigation.
 */

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function VisitorTracker() {
  const pathname = usePathname();

  useEffect(() => {
    /* Only fire once per session */
    const key = "site_visit_tracked";
    if (typeof sessionStorage !== "undefined" && sessionStorage.getItem(key)) return;

    const payload = {
      page: pathname,
      ua:   navigator.userAgent,
      ref:  document.referrer || "",
    };

    /* Fire-and-forget — never await, never block UI */
    fetch("/api/track", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify(payload),
    }).catch(() => {/* silent */});

    if (typeof sessionStorage !== "undefined") {
      sessionStorage.setItem(key, "1");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); /* Only on mount — once per session */

  return null; /* Renders nothing */
}
