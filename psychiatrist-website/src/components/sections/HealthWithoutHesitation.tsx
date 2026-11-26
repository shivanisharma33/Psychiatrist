import Image from "next/image";
import { awarenessStatements } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/reveal";

/** "09 Health Without Hesitation". */
export function HealthWithoutHesitation() {
  return (
    <section aria-labelledby="awareness-heading" className="bg-womens section-y">
      <div className="container-site flex flex-col gap-6 md:gap-10 xl:flex-row xl:items-center xl:gap-20">
        <div
          data-reveal
          className="flex h-[300px] w-full items-center justify-center overflow-hidden rounded-card-lg bg-cream md:h-[460px] xl:h-[520px] xl:w-[560px] xl:shrink-0"
        >
          <Image
            src="/illustrations/awareness.svg"
            alt="Illustration of two people under a large speech bubble with plants"
            width={480}
            height={420}
            unoptimized
            className="h-[262px] w-[300px] max-w-none md:h-[420px] md:w-[480px]"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-start gap-6">
          <SectionHeading
            id="awareness-heading"
            eyebrow="Health without hesitation"
            heading="Some Conversations Should Be Easier."
            body="Mental health, emotional well-being and women's mental health are all part of feeling well. Asking for professional guidance should never feel embarrassing."
          />
          <ul className="flex w-full flex-col gap-6">
            {awarenessStatements.map((s, i) => (
              <li
                key={s.text}
                {...reveal(i + 1)}
                className="flex items-center gap-4 rounded-card-sm bg-surface p-5 transition-[translate,box-shadow] duration-300 ease-(--ease-calm) hover:-translate-y-0.5 hover:shadow-(--shadow-card-hover)"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-womens">
                  <Icon src={s.icon} size={24} />
                </span>
                <span className="t-card-heading-sm text-ink">{s.text}</span>
              </li>
            ))}
          </ul>
          <Button href="/#care" trailingIcon="/icons/arrow-right-white.svg" className="w-full md:w-auto">
            Explore Your Care Options
          </Button>
          <p className="hidden t-caption text-secondary md:block">Brand beliefs — not patient testimonials.</p>
        </div>
      </div>
    </section>
  );
}
