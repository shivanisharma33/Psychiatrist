import { credentials } from "@/data/content";
import { showPendingContent } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PendingTag } from "@/components/ui/PendingTag";
import { ProfileDialogButton } from "./ProfileDialogButton";
import { reveal } from "@/lib/reveal";

/**
 * "08 Meet Your Doctor".
 * Credentials render only when verified values are supplied by the hospital.
 * In review mode the pending slots are shown exactly as in the design.
 */
export function DoctorProfile() {
  const visibleCredentials = credentials.filter((c) => c.value !== null || showPendingContent);

  return (
    <section id="about-doctor" aria-labelledby="doctor-heading" className="scroll-mt-16 bg-surface section-y">
      <div className="container-site flex flex-col gap-6 xl:flex-row xl:items-center xl:gap-16">
        {/* Portrait slot — replace with the approved, consented photograph. */}
        <div
          data-reveal
          className="flex h-[400px] w-full flex-col items-center justify-center gap-3 rounded-card-lg bg-mental p-8 text-center xl:h-[560px] xl:w-[480px] xl:shrink-0"
        >
          <span className="flex size-[72px] items-center justify-center rounded-full bg-surface">
            <Icon src="/icons/icon-user.svg" size={32} label="Portrait placeholder" />
          </span>
          {showPendingContent ? (
            <>
              <p className="w-full max-w-[320px] t-body-strong text-ink">Authentic portrait of Dr. Abhinav</p>
              <p className="w-full max-w-[320px] t-small text-secondary">
                Use a real, recent, consented professional photograph in natural light. No stock models or AI
                likenesses.
              </p>
              <p className="w-full max-w-[320px] t-caption text-secondary">
                4:5 · ≥ 1200 × 1500 · WebP/AVIF · alt=&quot;Dr. Abhinav, psychiatrist at Ashok Hospital&quot;
              </p>
            </>
          ) : (
            <p className="t-body-strong text-ink">Dr. Abhinav</p>
          )}
        </div>

        <div {...reveal(1, 120)} className="flex min-w-0 flex-1 flex-col items-start gap-6">
          <div className="flex flex-col gap-3">
            <p className="t-eyebrow">Your healthcare professional</p>
            <h2 id="doctor-heading" className="t-h2 max-xl:text-[30px] max-xl:leading-[1.2] max-xl:tracking-[-0.3px]">
              Meet Dr. Abhinav.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 md:flex-row md:flex-wrap md:items-center">
            <span className="flex items-center gap-2 rounded-full bg-indigo-subtle py-2 pr-3.5 pl-3 t-small-strong text-brand">
              <Icon src="/icons/icon-stethoscope-18.svg" size={18} />
              Psychiatrist
            </span>
            <span className="flex items-center gap-1.5 t-small-strong text-secondary">
              <Icon src="/icons/map-pin-18.svg" size={18} />
              Ashok Hospital, Garhshankar
            </span>
          </div>

          <p className="t-body-lg text-ink max-md:text-[18px]">
            Professional psychiatric guidance begins with understanding individual experiences and discussing
            appropriate care options.
          </p>
          {showPendingContent && <PendingTag label="Proposed statement — approval required" />}

          {visibleCredentials.length > 0 && (
            <ul className="grid w-full grid-cols-1 gap-4 xl:grid-cols-[repeat(2,minmax(0,332px))]">
              {visibleCredentials.map((c) => (
                <li key={c.label} className="flex items-center gap-3 rounded-alt border border-line bg-surface p-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-input bg-indigo-subtle">
                    <Icon src={c.icon} size={20} />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <p className="t-small text-secondary">{c.label}</p>
                    <p className="flex items-center gap-1.5 t-small-strong">
                      {c.value ? (
                        <span className="text-ink">{c.value}</span>
                      ) : showPendingContent ? (
                        <>
                          <Icon src="/icons/icon-alert.svg" size={14} />
                          <span className="text-warning">Pending verification</span>
                        </>
                      ) : null}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {showPendingContent && (
            <div className="flex w-full flex-col gap-2 rounded-card-sm border border-dashed border-input p-5">
              <p className="t-body-strong text-ink">Professional biography &amp; treatment philosophy</p>
              <p className="t-small text-secondary">
                Approved copy pending (60–90 words). Keep it human and specific; no outcome claims, no superlatives.
              </p>
            </div>
          )}

          <div className="flex w-full flex-col gap-3 xl:w-auto xl:flex-row">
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
