import Image from "next/image";
import { credentials, doctorBio } from "@/data/content";
import { showPendingContent } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ProfileDialogButton } from "./ProfileDialogButton";
import { reveal } from "@/lib/reveal";

/**
 * "08 Meet Your Doctor" — Dr. Abhinav Dhami | MD Psychiatry.
 * Authentic portrait and complete clinical biography and treatment philosophy.
 */
export function DoctorProfile() {
  const visibleCredentials = credentials.filter((c) => c.value !== null || showPendingContent);

  return (
    <section id="about-doctor" aria-labelledby="doctor-heading" className="scroll-mt-16 bg-surface section-y">
      <div className="container-site flex flex-col gap-8 xl:flex-row xl:items-start xl:gap-16">
        {/* Authentic portrait */}
        <div
          data-reveal
          className="relative aspect-[3/4] w-full max-w-[480px] self-center overflow-hidden rounded-card-lg border border-line bg-surface shadow-md xl:h-[640px] xl:w-[460px] xl:shrink-0"
        >
          <Image
            src={doctorBio.photo}
            alt="Dr. Abhinav Dhami | MD Psychiatry, Psychiatrist at Ashok Hospital"
            fill
            sizes="(max-width: 1280px) 100vw, 460px"
            className="object-cover object-top"
            priority
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/90 via-dark/50 to-transparent p-6 text-white">
            <span className="text-xs font-semibold tracking-wider text-brand-subtle uppercase">Psychiatrist</span>
            <p className="font-display text-2xl font-bold tracking-tight text-white">{doctorBio.name}</p>
            <p className="text-sm font-medium text-white/90">
              {doctorBio.degrees} · {doctorBio.experience}
            </p>
          </div>
        </div>

        <div {...reveal(1, 120)} className="flex min-w-0 flex-1 flex-col items-start gap-6">
          <div className="flex flex-col gap-2">
            <p className="t-eyebrow">Your healthcare professional</p>
            <h2 id="doctor-heading" className="t-h2 max-xl:text-[30px] max-xl:leading-[1.2] max-xl:tracking-[-0.3px]">
              Meet Dr. Abhinav Dhami.
            </h2>
            <p className="t-card-heading text-brand font-semibold">MD Psychiatry</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="flex items-center gap-2 rounded-full bg-indigo-subtle py-1.5 pr-3.5 pl-3 t-small-strong text-brand">
              <Icon src="/icons/icon-stethoscope-18.svg" size={18} />
              Psychiatrist
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-mental/60 py-1.5 px-3 t-small-strong text-ink">
              <Icon src="/icons/icon-clock.svg" size={16} />
              10 Years Experience
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-surface border border-line py-1.5 px-3 t-small-strong text-secondary">
              <Icon src="/icons/icon-award.svg" size={16} />
              Ex-Assistant Professor
            </span>
            <span className="flex items-center gap-1.5 t-small-strong text-secondary">
              <Icon src="/icons/map-pin-18.svg" size={18} />
              Ashok Hospital, Garhshankar
            </span>
          </div>

          {/* Full Bio paragraphs */}
          <div className="flex flex-col gap-4 text-ink">
            {doctorBio.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "t-body-lg text-ink font-medium max-md:text-[18px]"
                    : "t-body text-secondary max-md:text-[16px]"
                }
              >
                {p}
              </p>
            ))}
          </div>

          {/* Credentials grid */}
          {visibleCredentials.length > 0 && (
            <div className="w-full pt-2">
              <p className="mb-3 t-small-strong text-ink">Professional Credentials &amp; Practice Information</p>
              <ul className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
                {visibleCredentials.map((c) => (
                  <li key={c.label} className="flex items-center gap-3 rounded-alt border border-line bg-surface p-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-input bg-indigo-subtle">
                      <Icon src={c.icon} size={20} />
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <p className="t-small text-secondary">{c.label}</p>
                      <p className="flex items-center gap-1.5 t-small-strong">
                        {c.value ? (
                          <span className="text-ink">{c.value}</span>
                        ) : null}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex w-full flex-col gap-3 pt-2 xl:w-auto xl:flex-row">
            <Button href="/#book" trailingIcon="/icons/arrow-right-white.svg" className="w-full xl:w-auto">
              Book a Consultation
            </Button>
            <ProfileDialogButton className="w-full xl:w-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
