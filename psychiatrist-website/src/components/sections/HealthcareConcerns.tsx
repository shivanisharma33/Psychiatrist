"use client";

import { useEffect, useState } from "react";
import { categories, categoryOrder, concerns } from "@/data/content";
import { showPendingContent } from "@/config/site";
import type { CategoryId, Concern } from "@/types/content";
import { openBooking } from "@/components/booking/events";
import type { Area } from "@/components/booking/bookingData";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TabList } from "@/components/ui/Tabs";
import { TextLinkButton } from "@/components/ui/TextLink";
import { cn } from "@/lib/cn";

const tabs = categoryOrder.map((id) => ({ id, label: categories[id].label, glyph: categories[id].glyph }));

/** Category tab → Booking Flow area of support (pre-selected from service CTAs). */
const areaFor: Record<CategoryId, Area> = { mental: "mental", sexual: "emotional", womens: "womens" };

/** "05 What We Can Help With" — tabbed areas of support. */
export function HealthcareConcerns() {
  const [tab, setTab] = useState<CategoryId>("mental");
  const [active, setActive] = useState<Concern | null>(null);

  // Category cards link to #concerns-<id>: select the tab and scroll here.
  // Works for direct loads (/#concerns-sexual), back/forward, and repeated clicks.
  useEffect(() => {
    const select = (hash: string, scroll: boolean) => {
      const m = /#concerns-(mental|sexual|womens)$/.exec(hash);
      if (!m) return false;
      setTab(m[1] as CategoryId);
      if (scroll) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById("concerns")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
      return true;
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href") ?? "";
      if (!/^\/?#concerns-/.test(href)) return;
      e.preventDefault();
      if (select(href, true)) history.pushState(null, "", href.replace(/^\//, ""));
    };
    const onHash = () => select(window.location.hash, true);
    select(window.location.hash, true);
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
    };
  }, []);

  const all = concerns[tab];
  const badgeBg = categories[tab].bgClass;
  // Women's Mental Health: 4 cards then 3 wider cards (Figma row 2 at 411 px).
  const wideLastRow = all.length === 7;

  return (
    <section id="concerns" aria-labelledby="concerns-heading" className="scroll-mt-16 bg-surface section-y">
      <div className="container-site flex flex-col gap-6 md:items-center md:gap-10">
        <SectionHeading
          id="concerns-heading"
          align="center"
          eyebrow="Understanding your health"
          heading="Let's Talk About What Matters."
          body="Choose a category to see common areas of support. Descriptions are general information, not a diagnosis."
          className="md:w-full md:max-w-[760px]"
        />

        <TabList
          tabs={tabs}
          value={tab}
          onChange={setTab}
          idPrefix="concerns"
          label="Care categories"
          className="flex-col items-start gap-2 md:flex-row md:gap-3"
        />

        <div data-reveal id="concerns-panel" role="tabpanel" aria-labelledby={`concerns-tab-${tab}`} className="w-full">
          <ul key={tab} className="grid animate-fade-in grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-12">
            {all.map((c, i) => (
              <li
                key={`${tab}-${c.title}`}
                className={cn(
                  "flex flex-col items-start gap-4 rounded-card-sm border border-line bg-surface p-6 transition-[translate,box-shadow,border-color] duration-300 ease-(--ease-calm) hover:-translate-y-1 hover:border-input/40 hover:shadow-(--shadow-card-hover)",
                  wideLastRow && i >= 4 ? "xl:col-span-4" : "xl:col-span-3",
                )}
              >
                <span className={cn("flex size-12 items-center justify-center rounded-alt", badgeBg)}>
                  <Icon src={c.icon} size={24} />
                </span>
                <h3 className="w-full t-card-heading-sm text-ink">{c.title}</h3>
                <p className="w-full t-small text-secondary">{c.description}</p>
                {c.action === "booking" ? (
                  <TextLinkButton
                    label="Learn more"
                    aria-label="Not sure where to start? Open the booking questions"
                    aria-haspopup="dialog"
                    onClick={() => openBooking()}
                  />
                ) : (
                  <TextLinkButton
                    label="Learn more"
                    aria-label={`Learn more about ${c.title}`}
                    aria-haspopup="dialog"
                    onClick={() => setActive(c)}
                  />
                )}
              </li>
            ))}
          </ul>
        </div>

        {showPendingContent && (
          <p className="text-center t-small text-secondary">
            Switch tabs to see Emotional &amp; Behavioural and Women&apos;s Mental Health topics. All areas require the
            doctor&apos;s approval before publication.
          </p>
        )}
      </div>

      <Dialog open={active !== null} onClose={() => setActive(null)} title={active?.title ?? ""}>
        <p className="t-body text-secondary">{active?.description}</p>
        <p className="flex items-start gap-2 t-small text-secondary">
          <Icon src="/icons/icon-info-16.svg" size={16} className="mt-0.5" />
          General information, not a diagnosis. A consultation helps identify appropriate care.
        </p>
        <Button
          trailingIcon="/icons/arrow-right-white.svg"
          className="mt-2 self-start"
          aria-haspopup="dialog"
          onClick={() => {
            setActive(null);
            openBooking({ area: areaFor[tab] });
          }}
        >
          Book a Consultation
        </Button>
      </Dialog>
    </section>
  );
}
