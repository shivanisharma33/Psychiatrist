"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { BookingView } from "./BookingView";
import { emptyAnswers } from "./bookingData";
import { openBooking } from "./events";

/**
 * Figma "Booking Flow Preview": the real Booking Flow screen 04 (Area of
 * support), rendered at its native 1440×900 and scaled to fit. Decorative and
 * inert; activating it opens the live Booking Flow.
 */
export function BookingPreview({
  className,
  ...rest
}: { className?: string } & Omit<React.HTMLAttributes<HTMLDivElement>, "className">) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.44);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / 1440));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      {...rest}
      className={cn(
        "relative overflow-hidden rounded-card-md bg-surface p-3 shadow-[0_8px_24px_-4px_rgb(41_37_61/0.08)]",
        className,
      )}
    >
      <div
        ref={boxRef}
        className="relative w-full overflow-hidden rounded-card-sm"
        style={{ aspectRatio: "1440 / 900" }}
      >
        <div
          inert
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[900px] w-[1440px] origin-top-left"
          style={{ transform: `scale(${scale})` }}
        >
          <BookingView screen="area" answers={emptyAnswers} preview />
        </div>
        <button
          type="button"
          onClick={() => openBooking()}
          aria-label="Open the booking flow"
          className="absolute inset-0 rounded-card-sm transition-colors duration-200 hover:bg-brand/5 focus-visible:outline-offset-[-3px]"
        />
      </div>
    </div>
  );
}
