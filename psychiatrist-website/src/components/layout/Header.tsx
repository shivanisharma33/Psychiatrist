"use client";

import { useEffect, useId, useRef, useState } from "react";
import { careMenu, navLinks } from "@/data/content";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Wordmark } from "@/components/ui/Wordmark";
import { MobileNavigation } from "./MobileNavigation";

const navItem =
  "relative flex h-11 items-center gap-1 rounded-input px-3 py-2.5 t-body-strong text-ink transition-colors duration-150 hover:bg-indigo-subtle";

/** Underline marks the current section (shape, not colour alone). */
const activeUnderline =
  "after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:rounded-full after:bg-brand after:transition-transform after:duration-200 after:origin-left";

const spySections = ["care", "concerns", ...navLinks.map((l) => l.href.split("#")[1])];

/** Which nav entry is in view: "care" (Our Care) or one of navLinks. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = spySections.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        let best: string | null = null;
        let max = 0;
        for (const [id, r] of visible) if (r > max) [best, max] = [id, r];
        setActive(best === "concerns" ? "care" : best);
      },
      { rootMargin: "-80px 0px -45% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [careOpen, setCareOpen] = useState(false);
  const careId = useId();
  const careRef = useRef<HTMLDivElement>(null);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!careOpen) return;
    const onDown = (e: MouseEvent) => {
      if (careRef.current && !careRef.current.contains(e.target as Node)) setCareOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCareOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [careOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-150",
        "border-line bg-surface",
        scrolled ? "xl:border-line xl:bg-surface" : "xl:border-transparent xl:bg-canvas",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-input focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <div className="container-site flex h-[63px] items-center justify-between xl:h-[79px]">
        <Wordmark />

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-2 xl:flex">
          <div ref={careRef} className="relative">
            <button
              type="button"
              className={cn(navItem, active === "care" && activeUnderline)}
              aria-expanded={careOpen}
              aria-controls={careId}
              onClick={() => setCareOpen((o) => !o)}
            >
              <span>Our Care</span>
              <Icon
                src="/icons/chevron-down.svg"
                size={18}
                className={cn("transition-transform duration-150", careOpen && "rotate-180")}
              />
            </button>
            <ul
              id={careId}
              hidden={!careOpen}
              className="absolute top-full left-0 mt-2 w-80 animate-slide-down rounded-card-sm border border-line bg-surface p-2 shadow-[var(--shadow-card-hover)]"
            >
              {careMenu.map(({ id, label, glyph }) => (
                <li key={id}>
                  <a
                    href={`/#care-${id}`}
                    onClick={() => setCareOpen(false)}
                    className="flex items-center gap-3 rounded-input px-3 py-2.5 t-body-strong text-ink hover:bg-indigo-subtle"
                  >
                    <Icon src={glyph} size={20} />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href.split("#")[1] ? "location" : undefined}
              className={cn(navItem, active === l.href.split("#")[1] && activeUnderline)}
            >
              {l.label}
            </a>
          ))}
          <span className="w-4" aria-hidden="true" />
          <Button href="/#book" size="md">
            Book Appointment
          </Button>
        </nav>

        <MobileNavigation />
      </div>
    </header>
  );
}
