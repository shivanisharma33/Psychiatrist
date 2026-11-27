import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

/** Hero chips (Figma "Care Chips", revised hero). */
const heroChips = [
  { label: "Mental Health", glyph: "/icons/glyph-mental.svg", bg: "bg-mental", href: "/#care-mental" },
  { label: "Emotional Well-being", glyph: "/icons/glyph-emotional.svg", bg: "bg-sexual", href: "/#care-sexual" },
  { label: "Women's Mental Health", glyph: "/icons/glyph-womens.svg", bg: "bg-womens", href: "/#care-womens" },
];

/** "02 Hero" — revised Figma hero ("A Little Support Can Make a Big Difference."). */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden bg-canvas">
      <div className="relative container-site flex flex-col gap-4 pt-6 pb-10 md:gap-10 md:pt-12 md:pb-20 xl:flex-row xl:items-center xl:gap-12 xl:pt-14 xl:pb-[88px]">
        {/* Decorative lavender orb (Figma ellipse) */}
        <Image
          src="/illustrations/orb-lavender.svg"
          alt=""
          aria-hidden
          width={780}
          height={780}
          priority
          unoptimized
          className="pointer-events-none absolute top-[-180px] left-[150px] size-[420px] max-w-none md:top-[-200px] md:left-[360px] md:size-[760px] xl:top-[-140px] xl:left-[760px] xl:size-[780px]"
        />

        <div className="relative flex min-w-0 flex-1 flex-col items-start gap-4 md:gap-6">
          <p className="flex items-center gap-1.5 rounded-full border border-line bg-surface py-1.5 pr-3 pl-2.5 md:gap-2 md:py-2 md:pr-3.5 md:pl-3">
            <Icon src="/icons/icon-sparkles.svg" size={16} className="size-3.5 md:size-4" />
            <span className="t-eyebrow whitespace-nowrap">Mental health care, made simple.</span>
          </p>

          <h1
            id="hero-heading"
            className="w-full font-display text-[40px] leading-[1.1] font-bold tracking-[-0.6px] text-ink md:text-[72px] md:leading-[1.05] md:tracking-[-1.44px]"
          >
            A Little Support Can Make a Big Difference.
          </h1>
          <p className="w-full t-body text-secondary md:t-body-lg">
            From everyday stress to complex mental health concerns, find professional care in a space where you can
            speak openly.
          </p>

          <div className="flex w-full flex-col gap-4 md:w-auto md:flex-row md:gap-3">
            <Button href="/#book" trailingIcon="/icons/arrow-right-white.svg" className="w-full md:w-auto">
              Find the Right Care
            </Button>
            <Button
              href="/#book"
              variant="secondary"
              leadingIcon="/icons/calendar-brand-20.svg"
              className="w-full md:w-auto"
            >
              Book a Consultation
            </Button>
          </div>

          <ul className="flex w-full flex-wrap gap-2 md:gap-2.5" aria-label="Care categories">
            {heroChips.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  className={`flex h-11 items-center gap-2 rounded-full py-2 pr-4 pl-3 t-small-strong whitespace-nowrap text-ink transition-[filter] duration-150 hover:brightness-[0.97] ${c.bg}`}
                >
                  <Icon src={c.glyph} size={20} />
                  {c.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Doctor identity */}
          <div className="flex w-full items-center gap-3 rounded-card-sm border border-line bg-surface p-3 md:w-auto md:gap-3.5 md:rounded-full md:py-2 md:pr-5 md:pl-2.5">
            <div className="relative size-12 shrink-0 overflow-hidden rounded-full border border-line">
              <Image
                src="/images/dr-abhinav-dhami.jpg"
                alt="Dr. Abhinav Dhami, MD Psychiatry"
                fill
                sizes="48px"
                className="object-cover object-top"
              />
            </div>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="t-body-strong text-ink">Dr. Abhinav Dhami | MD Psychiatry</span>
              <span className="t-small text-secondary">Psychiatrist at Ashok Hospital, Garhshankar, Punjab</span>
            </span>
          </div>
        </div>

        {/* Figma "Hero Illustration" — Hero v2, A Little Support (600 × 560). */}
        <div className="relative flex w-full justify-center xl:w-[600px] xl:shrink-0">
          <Image
            src="/illustrations/hero-a-little-support.svg"
            alt="A relaxed young adult holding a warm drink beside a supportive older relative, near an arched window"
            width={600}
            height={560}
            priority
            unoptimized
            className="h-auto w-full max-w-[600px]"
          />
        </div>
      </div>
    </section>
  );
}
