"use client";

import { useId, useState } from "react";
import { faqs, faqTabs, type FaqTab } from "@/data/content";
import { showPendingContent, siteConfig, telHref } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TabList } from "@/components/ui/Tabs";
import { cn } from "@/lib/cn";
import { reveal } from "@/lib/reveal";

function FaqAccordionItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  return (
    <li
      className={cn(
        "rounded-card-sm bg-surface transition-colors duration-150",
        open ? "border-[1.5px] border-brand" : "border border-line",
      )}
    >
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className={cn("flex w-full items-center gap-4 text-left", open ? "p-6 pb-0" : "p-6")}
        >
          <span className="min-w-0 flex-1 t-body-strong text-ink">{question}</span>
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-full transition-colors duration-150",
              open ? "bg-brand" : "bg-indigo-subtle",
            )}
          >
            <Icon src={open ? "/icons/icon-minus-white.svg" : "/icons/icon-plus.svg"} size={20} />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        className={cn(
          "grid transition-[grid-template-rows] duration-250 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden" inert={!open}>
          <p className="px-6 pt-3 pb-6 t-body text-secondary">{answer}</p>
        </div>
      </div>
    </li>
  );
}

/** "11 Category FAQ". */
export function FAQ() {
  const [tab, setTab] = useState<FaqTab>("general");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = faqs[tab]
    .filter((f) => f.answer !== null || showPendingContent)
    .map((f) => ({
      ...f,
      answer: f.answer ?? "Approved answer pending. Please contact the appointment team for details.",
    }));

  return (
    <section id="faqs" aria-labelledby="faq-heading" className="scroll-mt-16 bg-surface section-y">
      <div className="container-site flex flex-col gap-6 md:gap-10 xl:flex-row xl:items-start xl:gap-16">
        <div className="flex flex-col gap-8 xl:w-[400px] xl:shrink-0">
          <SectionHeading
            id="faq-heading"
            eyebrow="Let's clear things up"
            heading="Questions Are Always Welcome."
            body="Short answers to common questions. For anything personal, speak with the appointment team."
            bodyClassName="hidden md:block"
          />
          <div className="hidden flex-col items-start gap-4 rounded-card bg-indigo-subtle p-6 md:flex">
            <p className="t-card-heading-sm text-ink">Still have a question?</p>
            <p className="t-small text-secondary">
              Our appointment team can explain consultation options. Please don&apos;t share detailed medical
              information over the phone line.
            </p>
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

        <div {...reveal(1, 120)} className="flex min-w-0 flex-1 flex-col gap-6">
          <TabList
            tabs={faqTabs}
            value={tab}
            onChange={(id) => {
              setTab(id);
              setOpenIndex(0);
            }}
            idPrefix="faq"
            label="FAQ categories"
            className="flex-wrap gap-2 md:gap-3"
          />
          <div id="faq-panel" role="tabpanel" aria-labelledby={`faq-tab-${tab}`}>
            <ul key={tab} className="flex animate-fade-in flex-col gap-6 md:gap-3">
              {items.map((f, i) => (
                <FaqAccordionItem
                  key={`${tab}-${f.question}`}
                  question={f.question}
                  answer={f.answer}
                  open={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
