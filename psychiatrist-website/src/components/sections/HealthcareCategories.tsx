import Image from "next/image";
import { categories, categoryCards } from "@/data/content";
import { buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PendingTag } from "@/components/ui/PendingTag";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/lib/cn";
import { reveal } from "@/lib/reveal";

const illustrationAlt: Record<string, string> = {
  mental: "Illustration of a person surrounded by soft thought shapes",
  sexual: "Illustration of two people side by side with overlapping circles",
  womens: "Illustration of three women of different ages with botanical shapes",
};

/** "04 Choose Your Care" — large illustrated category cards. */
export function HealthcareCategories() {
  return (
    <section id="care" aria-labelledby="care-heading" className="bg-canvas section-y">
      <div className="container-site flex flex-col gap-6 md:gap-12">
        <div className="flex flex-col gap-0 md:items-start xl:flex-row xl:items-end xl:justify-between xl:gap-6">
          <SectionHeading
            id="care-heading"
            eyebrow="Care that fits your needs"
            heading="Different Concerns. The Right Place to Start."
            body="Explore different areas of healthcare and find guidance about the appropriate consultation."
            className="xl:w-[760px]"
            headingClassName="xl:max-w-[740px]"
          />
          <div className="hidden md:block">
            <TextLink href="/#guided-care" label="Not sure? Get guided help" />
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start xl:grid-cols-3 xl:items-stretch">
          {categoryCards.map((card, i) => {
            const meta = categories[card.id];
            return (
              <li
                {...reveal(i)}
                key={card.id}
                id={`care-${card.id}`}
                className={cn("scroll-mt-24", card.id === "womens" && "md:col-span-2 xl:col-span-1")}
              >
                <a
                  href={card.href ?? `/#concerns-${card.id}`}
                  className={cn(
                    "group/card flex h-full flex-col items-start gap-6 overflow-hidden rounded-card-lg p-8 transition-[translate,box-shadow] duration-300 ease-(--ease-calm) hover:-translate-y-1 hover:shadow-(--shadow-card-hover)",
                    meta.bgClass,
                  )}
                >
                  <span className="flex h-[220px] w-full items-center justify-center overflow-hidden rounded-card bg-surface">
                    <Image
                      src={card.illustration}
                      alt={card.alt ?? illustrationAlt[card.id]}
                      width={320}
                      height={200}
                      unoptimized
                      className="h-[200px] w-[320px] max-w-none"
                    />
                  </span>
                  <span className="flex items-center gap-3">
                    <Icon src={card.glyph ?? meta.glyph} size={28} />
                    <h3 className="t-h3 text-ink">{card.title ?? meta.label}</h3>
                  </span>
                  <p className="t-body text-ink">{card.description}</p>
                  <span className="flex flex-wrap gap-2">
                    {card.topics.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-surface px-3 py-1.5 t-small-strong whitespace-nowrap text-ink"
                      >
                        {t}
                      </span>
                    ))}
                    {card.more && (
                      <span className="rounded-full border border-input px-3 py-1.5 t-small-strong whitespace-nowrap text-ink">
                        {card.more}
                      </span>
                    )}
                  </span>
                  {card.pending && <PendingTag label={card.pending} />}
                  <span className={buttonClasses("secondary", "md")} aria-hidden="true">
                    <span>{card.cta}</span>
                    <Icon
                      src="/icons/arrow-right-brand-20.svg"
                      size={20}
                      className="transition-transform duration-150 group-hover/card:translate-x-0.5"
                    />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
