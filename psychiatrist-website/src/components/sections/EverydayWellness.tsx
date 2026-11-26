"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { wellnessExercises } from "@/data/content";
import { showPendingContent } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { PendingTag } from "@/components/ui/PendingTag";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { ExerciseGuide } from "@/components/wellness/ExerciseGuide";
import { reveal } from "@/lib/reveal";

type Exercise = (typeof wellnessExercises)[number];

/** "10 Everyday Wellness Toolkit" — 4-up grid (desktop), 2-up (tablet),
 *  scroll-snap carousel with pager (mobile). */
export function EverydayWellness() {
  const [active, setActive] = useState<Exercise | null>(null);
  const [page, setPage] = useState(0);
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const card = track.firstElementChild as HTMLElement | null;
      if (!card) return;
      const step = card.offsetWidth + 16;
      setPage(Math.min(wellnessExercises.length - 1, Math.round(track.scrollLeft / step)));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (i: number) => {
    const track = trackRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    if (track && card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  };

  return (
    <section aria-labelledby="wellness-heading" className="bg-canvas section-y">
      <div className="container-site flex flex-col gap-6 md:gap-10">
        <SectionHeading
          id="wellness-heading"
          eyebrow="Little moments of well-being"
          heading="Small Steps for Everyday Wellness."
          body={
            <>
              <span className="md:hidden">Swipe to explore. Stop at any time.</span>
              <span className="hidden md:inline">Short, gentle exercises you can try anywhere. Stop at any time.</span>
            </>
          }
          className="xl:w-[760px]"
        />

        <div className="flex flex-col gap-6">
          <ul
            ref={trackRef}
            aria-label="Wellness exercises"
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 xl:grid-cols-4"
          >
            {wellnessExercises.map((ex, i) => (
              <li
                key={ex.id}
                {...reveal(i)}
                className="relative flex w-[280px] shrink-0 snap-start flex-col items-start gap-4 rounded-card border border-line bg-surface p-6 transition-[translate,box-shadow] duration-300 ease-(--ease-calm) hover:-translate-y-1 hover:shadow-(--shadow-card-hover) md:w-auto"
              >
                <span
                  className={cn(
                    "flex h-[140px] w-full items-center justify-center overflow-hidden rounded-card-sm",
                    ex.bgClass,
                  )}
                >
                  <Image
                    src={ex.illustration}
                    alt=""
                    width={160}
                    height={120}
                    unoptimized
                    className="h-[120px] w-[160px] max-w-none"
                  />
                </span>
                <span className="flex items-center gap-1.5 t-small-strong text-secondary">
                  <Icon src="/icons/icon-clock-16.svg" size={16} />
                  <span>
                    <span className="sr-only">Duration: </span>
                    {ex.duration}
                  </span>
                </span>
                <h3 className="w-full t-card-heading-sm text-ink">{ex.title}</h3>
                <p className="w-full t-small text-secondary">{ex.body}</p>
                <Button
                  variant="secondary"
                  size="md"
                  leadingIcon="/icons/icon-play.svg"
                  aria-haspopup="dialog"
                  aria-label={`Start exercise: ${ex.title}`}
                  onClick={() => setActive(ex)}
                >
                  Start exercise
                </Button>
                <PendingTag label="Clinical review pending" />
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5 md:hidden" role="group" aria-label="Choose exercise">
            {wellnessExercises.map((ex, i) => (
              <button
                key={ex.id}
                type="button"
                aria-label={`Show ${ex.title}`}
                aria-current={page === i ? "true" : undefined}
                onClick={() => goTo(i)}
                className="flex h-6 min-w-6 items-center justify-center"
              >
                <span
                  className={cn(
                    "block h-2 rounded-full transition-all duration-150",
                    page === i ? "w-6 bg-brand" : "w-2 bg-line",
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-card-sm bg-indigo-subtle p-4 md:items-center md:gap-3 md:p-5">
          <Icon src="/icons/icon-info-20.svg" size={20} className="mt-0.5 size-[18px] md:mt-0 md:size-5" />
          <p className="t-small text-ink md:t-body">
            <span className="md:hidden">
              General wellness resources — not a replacement for professional assessment, psychiatric care or treatment.
            </span>
            <span className="hidden md:inline">
              These exercises are general wellness resources. They do not replace professional medical assessment,
              psychiatric care or treatment.
            </span>
          </p>
        </div>
      </div>

      <Dialog open={active !== null} onClose={() => setActive(null)} title={active?.title ?? ""}>
        <p className="flex items-center gap-1.5 t-small-strong text-secondary">
          <Icon src="/icons/icon-clock-16.svg" size={16} />
          {active?.duration}
        </p>
        <p className="t-body text-secondary">{active?.body} You can stop at any time.</p>
        {active && <ExerciseGuide key={active.id} id={active.id} />}
        {showPendingContent && <PendingTag label="Clinical review pending" />}
        <p className="flex items-start gap-2 t-small text-secondary">
          <Icon src="/icons/icon-info-16.svg" size={16} className="mt-0.5" />A general wellness resource — not a
          replacement for professional assessment or treatment. If you are in immediate danger, contact local emergency
          services.
        </p>
      </Dialog>
    </section>
  );
}
