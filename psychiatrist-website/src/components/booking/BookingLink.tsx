"use client";

import type { ComponentPropsWithoutRef } from "react";
import { openBooking } from "./events";

/** Plain text link that opens the Booking Flow (works on every page; the flow is mounted in the root layout). */
export function BookingLink({ children, ...rest }: Omit<ComponentPropsWithoutRef<"a">, "href">) {
  return (
    <a
      href="#book"
      aria-haspopup="dialog"
      onClick={(e) => {
        e.preventDefault();
        openBooking();
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
