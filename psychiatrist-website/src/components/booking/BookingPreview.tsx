"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { BookingView } from "./BookingView";
import { emptyAnswers, type BookingAnswers, type Screen } from "./bookingData";
import { openBooking } from "./events";

const PREVIEW_STEPS: { screen: Screen; answers: BookingAnswers; label: string; reference?: string }[] = [
  {
    screen: "bookingFor",
    answers: { ...emptyAnswers, bookingFor: "myself" },
    label: "Step 1: Who it's for",
  },
  {
    screen: "consultationType",
    answers: { ...emptyAnswers, bookingFor: "myself", consultationType: "first" },
    label: "Step 2: Consultation type",
  },
  {
    screen: "area",
    answers: { ...emptyAnswers, bookingFor: "myself", consultationType: "first", area: "mental", topics: ["Anxiety"] },
    label: "Step 3: Area of support",
  },
  {
    screen: "date",
    answers: {
      ...emptyAnswers,
      bookingFor: "myself",
      consultationType: "first",
      area: "mental",
      topics: ["Anxiety"],
      preferredDate: "2026-11-28",
    },
    label: "Step 4: Preferred date",
  },
  {
    screen: "confirmation",
    answers: {
      ...emptyAnswers,
      bookingFor: "myself",
      consultationType: "first",
      area: "mental",
      topics: ["Anxiety"],
      preferredDate: "2026-11-28",
      preferredTime: "morning",
      fullName: "Priya Sharma",
      mobile: "9876543210",
      consent: true,
    },
    reference: "ENQ-20261128-4B8C",
    label: "Step 5: Confirmation",
  },
];

/**
 * Animated Booking Flow Preview:
 * Automatically cycles through the booking screens to show the full process in motion (like an animated video/GIF),
 * with 0 extra download weight and crisp vector rendering.
 * Hovering pauses the animation; clicking anywhere opens the live modal.
 */
export function BookingPreview({
  className,
  ...rest
}: { className?: string } & Omit<React.HTMLAttributes<HTMLDivElement>, "className">) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.44);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / 1440));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Auto-play through the steps every 3 seconds (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % PREVIEW_STEPS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentStep = PREVIEW_STEPS[stepIndex];

  return (
    <div
      {...rest}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={cn(
        "group relative overflow-hidden rounded-card-md bg-surface p-3 shadow-[0_8px_24px_-4px_rgb(41_37_61/0.08)] ring-1 ring-brand/10 transition-shadow duration-300 hover:shadow-xl",
        className,
      )}
    >
      <div
        ref={boxRef}
        className="relative w-full overflow-hidden rounded-card-sm bg-surface"
        style={{ aspectRatio: "1440 / 900" }}
      >
        {/* Render animated preview screen */}
        <div
          inert
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[900px] w-[1440px] origin-top-left transition-opacity duration-500 ease-in-out"
          style={{ transform: `scale(${scale})` }}
        >
          <BookingView
            key={currentStep.screen}
            screen={currentStep.screen}
            answers={currentStep.answers}
            reference={currentStep.reference}
            preview
          />
        </div>

        {/* Live animated preview badge / controls */}
        <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 shadow-sm backdrop-blur-md">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75" />
            <span className="relative inline-flex size-2.5 rounded-full bg-brand" />
          </span>
          <span className="text-xs font-medium text-ink">
            Process Demo • {currentStep.label}
          </span>
        </div>

        {/* Step dots */}
        <div className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1.5 shadow-sm backdrop-blur-md">
          {PREVIEW_STEPS.map((step, idx) => (
            <button
              key={step.screen}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setStepIndex(idx);
              }}
              className={cn(
                "size-2 rounded-full transition-all duration-300",
                idx === stepIndex ? "w-5 bg-brand" : "bg-neutral-300 hover:bg-neutral-400",
              )}
              aria-label={`Go to ${step.label}`}
            />
          ))}
        </div>

        {/* Overlay CTA button */}
        <button
          type="button"
          onClick={() => openBooking()}
          aria-label="Open the booking flow"
          className="absolute inset-0 flex items-center justify-center rounded-card-sm bg-transparent transition-colors duration-200 hover:bg-brand/5 focus-visible:outline-offset-[-3px]"
        >
          <span className="rounded-full bg-ink/80 px-4 py-2 text-xs font-medium text-white opacity-0 shadow-lg backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
            Click to try live booking ↗
          </span>
        </button>
      </div>
    </div>
  );
}
