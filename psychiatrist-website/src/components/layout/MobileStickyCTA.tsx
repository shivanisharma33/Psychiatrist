"use client";

import { useEffect, useState } from "react";
import { siteConfig, telHref } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/**
 * Mobile fixed bottom bar (≤ 767 px). Hidden while a form field is focused
 * (keyboard open) and while the mobile menu is open.
 */
export function MobileStickyCTA() {
  const [fieldFocused, setFieldFocused] = useState(false);

  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && el.matches("input:not([type=checkbox]):not([type=radio]), textarea, select");
    const onIn = (e: FocusEvent) => setFieldFocused(isField(e.target));
    const onOut = () => setFieldFocused(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface pb-[max(20px,env(safe-area-inset-bottom))] transition-transform duration-150 md:hidden print:hidden in-data-[menu-open]:hidden!",
        fieldFocused && "translate-y-full",
      )}
    >
      <div className="flex gap-3 px-5 py-3">
        <Button
          href={telHref(siteConfig.phones.appointments.tel)}
          variant="secondary"
          size="md"
          leadingIcon="/icons/phone-brand.svg"
          className="min-w-0 flex-1"
          aria-label={`Call now, ${siteConfig.phones.appointments.display}`}
        >
          Call Now
        </Button>
        <Button href="/#book" size="md" className="min-w-0 flex-1">
          Book Appointment
        </Button>
      </div>
    </div>
  );
}
