"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
}

/** Accessible modal built on the native <dialog> element (focus trap + Esc). */
export function Dialog({ open, onClose, title, subtitle, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      document.documentElement.dataset.menuOpen = "true";
    } else if (!open && el.open) {
      el.close();
    }
    if (!open) delete document.documentElement.dataset.menuOpen;
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className="m-auto w-[calc(100%-32px)] max-w-[620px] rounded-card-lg border border-line bg-surface p-0 text-ink shadow-[var(--shadow-floating)] backdrop:bg-ink/40"
    >
      <div className="flex flex-col gap-5 p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 id={titleId} className="t-h3-mobile md:t-h3 font-semibold text-ink">
              {title}
            </h2>
            {subtitle && <div className="text-secondary t-small flex items-center gap-1.5">{subtitle}</div>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-indigo-subtle transition-colors hover:bg-mental"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
              <path d="M5 5l10 10M15 5L5 15" stroke="#6553A3" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
