"use client";

import { BookingPreview } from "@/components/booking/BookingPreview";
import { openBooking } from "@/components/booking/events";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/reveal";

const facts = [
  "One question at a time — about 2 minutes",
  "No account and no medical history needed",
  "Your answers are never shared with advertising platforms",
];

/** "06 Guided Care Selection" — guided booking intro + Booking Flow preview. */
export function GuidedCare() {
  return (
    <section id="guided-care" aria-labelledby="guided-heading" className="scroll-mt-16 bg-indigo-subtle section-y">
      <div className="container-site flex flex-col gap-10 xl:flex-row xl:items-center xl:gap-16">
        <div data-reveal className="flex min-w-0 flex-1 flex-col items-start gap-6">
          <SectionHeading
            id="guided-heading"
            eyebrow="Guided booking"
            heading="Not Sure Where to Start?"
            body="Answer a few simple questions and we'll help you request the right consultation with Dr. Abhinav Dhami."
          />
          <ul className="flex w-full flex-col gap-6 md:gap-3">
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-2.5">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-surface">
                  <Icon src="/icons/check-brand-16.svg" size={16} />
                </span>
                <span className="t-body text-ink">{f}</span>
              </li>
            ))}
          </ul>
          <Button
            trailingIcon="/icons/arrow-right-white.svg"
            className="w-full md:w-auto"
            aria-haspopup="dialog"
            onClick={() => openBooking()}
          >
            Help Me Find the Right Care
          </Button>
          <p className="flex items-center gap-2 t-small text-secondary">
            <Icon src="/icons/icon-info-16.svg" size={16} />
            An appointment request — not a diagnostic assessment.
          </p>
        </div>

        <BookingPreview {...reveal(1, 150)} className="hidden w-full md:block xl:w-[657.6px] xl:shrink-0" />
      </div>
    </section>
  );
}
