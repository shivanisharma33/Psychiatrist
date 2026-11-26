"use client";

import { useState } from "react";
import { credentials } from "@/data/content";
import { showPendingContent, siteConfig, telHref } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";

/** "View Professional Profile" — shows only verified facts; pending items are flagged in review mode. */
export function ProfileDialogButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const items = credentials.filter((c) => c.value !== null || showPendingContent);

  return (
    <>
      <Button variant="secondary" className={className} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        View Professional Profile
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Dr. Abhinav">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-2 rounded-full bg-indigo-subtle py-2 pr-3.5 pl-3 t-small-strong text-brand">
            <Icon src="/icons/icon-stethoscope-18.svg" size={18} />
            Psychiatrist
          </span>
          <span className="flex items-center gap-1.5 t-small-strong text-secondary">
            <Icon src="/icons/map-pin-18.svg" size={18} />
            Ashok Hospital, Garhshankar
          </span>
        </div>
        <p className="t-body text-ink">
          Professional psychiatric guidance begins with understanding individual experiences and discussing appropriate
          care options.
        </p>
        {items.length > 0 && (
          <dl className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
            {items.map((c) => (
              <div key={c.label} className="flex flex-col gap-0.5">
                <dt className="t-small text-secondary">{c.label}</dt>
                <dd className="t-small-strong">
                  {c.value ?? (showPendingContent ? <span className="text-warning">Pending verification</span> : null)}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <p className="t-small text-secondary">
          Visit: Ashok Hospital, {siteConfig.address.display}. Consultation timings:{" "}
          {siteConfig.consultationTimings ?? "to be confirmed by the appointment team"}.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/#book" size="md" trailingIcon="/icons/arrow-right-white.svg" onClick={() => setOpen(false)}>
            Book a Consultation
          </Button>
          <Button
            href={telHref(siteConfig.phones.appointments.tel)}
            variant="secondary"
            size="md"
            leadingIcon="/icons/phone-brand.svg"
          >
            Call {siteConfig.phones.appointments.display}
          </Button>
        </div>
      </Dialog>
    </>
  );
}
