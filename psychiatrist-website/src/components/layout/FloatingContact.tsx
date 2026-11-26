"use client";

import { useEffect, useState } from "react";
import { showWhatsApp, siteConfig, telHref, whatsappHref } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/**
 * Floating contact (Figma "Floating Contact"): desktop/tablet only, fixed
 * bottom-right, 24 px inset, 12 px gap, 56 px buttons. Hidden while a modal is
 * open. Calm by design (Figma note: "No bounce/blink"): it fades in once the
 * visitor scrolls past the hero, shows a single soft halo on first appearance,
 * and reveals a label on hover/focus. All motion is off with reduced motion.
 */
function FloatButton({
  href,
  label,
  ariaLabel,
  tone,
  external,
  delay,
  visible,
}: {
  href: string;
  label: string;
  ariaLabel: string;
  tone: "brand" | "whatsapp";
  external?: boolean;
  delay: number;
  visible: boolean;
}) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      tabIndex={visible ? undefined : -1}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group/fab relative flex items-center justify-end"
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {/* Label pill: slides out to the left on hover / keyboard focus. */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute right-[68px] flex h-11 items-center rounded-full border border-line bg-surface px-4 t-small-strong whitespace-nowrap text-ink shadow-(--shadow-floating)",
          "translate-x-2 opacity-0 transition-[opacity,translate] duration-200 ease-(--ease-calm)",
          "group-hover/fab:translate-x-0 group-hover/fab:opacity-100 group-focus-visible/fab:translate-x-0 group-focus-visible/fab:opacity-100",
        )}
      >
        {label}
      </span>

      <span
        className={cn(
          "relative flex size-14 items-center justify-center rounded-full shadow-(--shadow-floating)",
          "transition-[translate,box-shadow,background-color,filter] duration-200 ease-(--ease-calm)",
          "group-hover/fab:-translate-y-0.5 group-hover/fab:shadow-[0_10px_28px_rgb(41_37_61/0.2)] group-active/fab:translate-y-0",
          tone === "brand" ? "bg-brand group-hover/fab:bg-brand-hover" : "bg-whatsapp group-hover/fab:brightness-95",
        )}
      >
        {/* One-time soft halo when the buttons first appear (never loops). */}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 rounded-full motion-reduce:hidden",
            tone === "brand" ? "bg-brand" : "bg-whatsapp",
            visible ? "animate-fab-halo" : "opacity-0",
          )}
          style={{ animationDelay: `${delay + 250}ms` }}
        />
        <Icon
          src={tone === "brand" ? "/icons/phone-white-24.svg" : "/icons/whatsapp-24.svg"}
          size={24}
          className="relative transition-transform duration-200 ease-(--ease-calm) group-hover/fab:scale-110"
        />
      </span>
    </a>
  );
}

export function FloatingContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Appear once the visitor has scrolled past most of the hero.
    const onScroll = () => setVisible(window.scrollY > Math.min(480, window.innerHeight * 0.5));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden={visible ? undefined : true}
      className={cn(
        "fixed right-6 bottom-6 z-30 hidden flex-col items-end gap-3 md:flex print:hidden in-data-[menu-open]:hidden!",
        "transition-[opacity,translate] duration-500 ease-(--ease-calm)",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <FloatButton
        href={telHref(siteConfig.phones.appointments.tel)}
        label={`Call ${siteConfig.phones.appointments.display}`}
        ariaLabel={`Call the appointment team, ${siteConfig.phones.appointments.display}`}
        tone="brand"
        delay={0}
        visible={visible}
      />
      {showWhatsApp && (
        <FloatButton
          href={whatsappHref}
          label="Chat on WhatsApp"
          ariaLabel="Message us on WhatsApp (opens in a new tab)"
          tone="whatsapp"
          external
          delay={80}
          visible={visible}
        />
      )}
    </div>
  );
}
