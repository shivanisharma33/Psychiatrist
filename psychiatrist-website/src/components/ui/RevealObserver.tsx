"use client";

import { useEffect } from "react";

/**
 * Inline script for <head>: enables reveal styles before first paint (no flash),
 * unless the user prefers reduced motion. A watchdog removes the class if the
 * observer never boots, so content can never stay hidden.
 */
export const revealBootScript = `(function(){try{var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){d.classList.add('reveal-ready');setTimeout(function(){if(!window.__revealBooted)d.classList.remove('reveal-ready')},4000)}}catch(e){}})();`;

declare global {
  interface Window {
    __revealBooted?: boolean;
  }
}

/** Reveals [data-reveal] elements as they scroll into view (once). */
export function RevealObserver() {
  useEffect(() => {
    window.__revealBooted = true;
    const root = document.documentElement;
    if (!root.classList.contains("reveal-ready")) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-revealed");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const observe = (scope: ParentNode) =>
      scope.querySelectorAll("[data-reveal]:not(.is-revealed)").forEach((el) => io.observe(el));
    observe(document);

    // Pick up elements rendered later (e.g. client-side state changes).
    const mo = new MutationObserver((records) => {
      for (const r of records)
        r.addedNodes.forEach((n) => {
          if (n instanceof HTMLElement) {
            if (n.matches("[data-reveal]")) io.observe(n);
            observe(n);
          }
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // Elements above the fold or skipped past via in-page navigation.
    const revealAboveViewport = () =>
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)").forEach((el) => {
        if (el.getBoundingClientRect().bottom < window.innerHeight) el.classList.add("is-revealed");
      });
    window.addEventListener("hashchange", revealAboveViewport);
    window.addEventListener("beforeprint", () =>
      document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-revealed")),
    );

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("hashchange", revealAboveViewport);
    };
  }, []);

  return null;
}
