"use client";

import { useEffect, useId, useRef, useState } from "react";
import { careMenu, navLinks } from "@/data/content";
import { siteConfig, telHref } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    document.documentElement.dataset.menuOpen = "true";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => {
      delete document.documentElement.dataset.menuOpen;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex size-11 items-center justify-center rounded-full transition-colors duration-150 hover:bg-indigo-subtle"
      >
        {open ? (
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
            <path d="M6 6l12 12M18 6L6 18" stroke="#29253D" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        ) : (
          <Icon src="/icons/icon-menu.svg" size={24} />
        )}
      </button>

      <div
        ref={panelRef}
        id={panelId}
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 z-40 animate-slide-down overflow-y-auto border-t border-line bg-surface"
      >
        <nav aria-label="Mobile" className="container-site flex flex-col gap-1 py-6">
          <p className="px-3 pb-1 t-eyebrow">Our Care</p>
          {careMenu.map(({ id, label, glyph }) => (
            <a
              key={id}
              href={`/#care-${id}`}
              onClick={close}
              className="flex min-h-11 items-center gap-3 rounded-input px-3 py-2.5 t-body-strong text-ink hover:bg-indigo-subtle"
            >
              <Icon src={glyph} size={20} />
              {label}
            </a>
          ))}
          <hr className="my-3 border-line" />
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={close}
              className="flex min-h-11 items-center rounded-input px-3 py-2.5 t-body-strong text-ink hover:bg-indigo-subtle"
            >
              {l.label}
            </a>
          ))}
          <div className="mt-6 flex flex-col gap-3">
            <Button href="/#book" fullWidth onClick={close}>
              Book Appointment
            </Button>
            <Button
              href={telHref(siteConfig.phones.appointments.tel)}
              variant="secondary"
              fullWidth
              leadingIcon="/icons/phone-brand.svg"
            >
              Call {siteConfig.phones.appointments.display}
            </Button>
          </div>
        </nav>
      </div>
    </div>
  );
}
