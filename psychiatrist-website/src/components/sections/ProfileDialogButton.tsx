"use client";

import { useState } from "react";
import Image from "next/image";
import { credentials, doctorBio } from "@/data/content";
import { showPendingContent, siteConfig, telHref } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";

/** "View Professional Profile" dialog — shows Dr. Abhinav Dhami's verified profile and bio. */
export function ProfileDialogButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const items = credentials.filter((c) => c.value !== null || showPendingContent);

  return (
    <>
      <Button variant="secondary" className={className} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        View Professional Profile
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Dr. Abhinav Dhami"
        subtitle="MD Psychiatry · Psychiatrist at Ashok Hospital"
      >
        <div className="flex max-h-[75vh] flex-col gap-5 overflow-y-auto pr-1">
          {/* Header row with photo thumbnail */}
          <div className="flex items-center gap-4">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-full border border-line shadow-xs">
              <Image
                src={doctorBio.photo}
                alt="Dr. Abhinav Dhami"
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1.5 rounded-full bg-indigo-subtle py-1 px-2.5 t-small-strong text-brand">
                  <Icon src="/icons/icon-stethoscope-18.svg" size={16} />
                  Psychiatrist
                </span>
                <span className="t-small-strong text-secondary">
                  10 Years Experience (Ex-Asst. Professor)
                </span>
              </div>
              <p className="flex items-center gap-1.5 t-small text-secondary">
                <Icon src="/icons/map-pin-18.svg" size={16} />
                Ashok Hospital, Garhshankar
              </p>
            </div>
          </div>

          {/* Bio paragraphs */}
          <div className="flex flex-col gap-3 rounded-card-sm bg-canvas p-4 text-ink">
            {doctorBio.paragraphs.map((p, idx) => (
              <p key={idx} className="t-body text-secondary leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          {items.length > 0 && (
            <dl className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
              {items.map((c) => (
                <div key={c.label} className="flex flex-col gap-0.5 rounded-input border border-line bg-surface p-2.5">
                  <dt className="t-small text-secondary">{c.label}</dt>
                  <dd className="t-small-strong text-ink">{c.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <p className="t-small text-secondary">
            Visit: Ashok Hospital, {siteConfig.address.display}. Consultation timings:{" "}
            {siteConfig.consultationTimings ?? "to be confirmed by the appointment team"}.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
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
        </div>
      </Dialog>
    </>
  );
}
