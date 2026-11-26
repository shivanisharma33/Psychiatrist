"use client";

import Image from "next/image";
import { useState } from "react";
import { showPendingContent, showWhatsApp, siteConfig, telHref, whatsappHref } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PendingTag } from "@/components/ui/PendingTag";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

function ContactRow({
  icon,
  label,
  children,
  href,
}: {
  icon: string;
  label: string;
  children: React.ReactNode;
  href?: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-alt bg-indigo-subtle">
        <Icon src={icon} size={24} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="t-small text-secondary">{label}</span>
        {href ? (
          <a href={href} className="t-body-strong text-ink hover:text-brand hover:underline">
            {children}
          </a>
        ) : (
          <div className="t-body-strong text-ink">{children}</div>
        )}
      </div>
    </div>
  );
}

/** Click-to-load map (privacy + performance). Reserves its size to avoid CLS. */
function MapPlaceholder() {
  const [loaded, setLoaded] = useState(false);
  const embed = siteConfig.mapsEmbedUrl;

  return (
    <div
      data-reveal
      className="relative h-[300px] w-full overflow-hidden rounded-card bg-sexual md:h-[440px] xl:w-[600px] xl:shrink-0"
    >
      {loaded && embed ? (
        <iframe
          src={embed}
          title="Map showing Ashok Hospital, Garhshankar"
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <>
          <Image src="/illustrations/map-abstract.svg" alt="" fill unoptimized sizes="600px" className="object-cover" />
          <div className="absolute top-1/2 left-1/2 flex w-[calc(100%-32px)] max-w-[320px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 rounded-card-sm bg-surface p-6 text-center shadow-[var(--shadow-floating)]">
            <Icon src="/icons/map-pin-28.svg" size={28} />
            <p className="t-body-strong text-ink">Map preview is paused</p>
            <p className="t-small text-secondary">
              Loading the map connects to Google and may set cookies. Address: Near Civil Hospital, Garhshankar, Punjab
              144527.
            </p>
            <Button
              variant="secondary"
              size="md"
              onClick={() => (embed ? setLoaded(true) : window.open(siteConfig.mapsUrl, "_blank", "noopener"))}
            >
              Load map
            </Button>
            <TextLink href={siteConfig.mapsUrl} label="Open in Google Maps" target="_blank" rel="noopener noreferrer" />
          </div>
        </>
      )}
    </div>
  );
}

/** "12 Contact & Location". */
export function ContactLocation() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-canvas section-y">
      <div className="container-site flex flex-col gap-6 md:gap-10 xl:flex-row xl:items-center xl:gap-16">
        <address className="flex min-w-0 flex-1 flex-col items-start gap-6 not-italic">
          <SectionHeading id="contact-heading" eyebrow="Connect with us" heading="Find Care Close to Home." />
          <ContactRow icon="/icons/map-pin-24.svg" label="Ashok Hospital">
            {siteConfig.address.display}
          </ContactRow>
          <ContactRow
            icon="/icons/phone-brand-24.svg"
            label="Appointment number"
            href={telHref(siteConfig.phones.appointments.tel)}
          >
            {siteConfig.phones.appointments.display}
          </ContactRow>
          <ContactRow
            icon="/icons/icon-hospital.svg"
            label="Hospital contact"
            href={telHref(siteConfig.phones.hospital.tel)}
          >
            {siteConfig.phones.hospital.display}
          </ContactRow>
          {(siteConfig.consultationTimings || showPendingContent) && (
            <ContactRow icon="/icons/icon-clock-24.svg" label="Consultation timings">
              <span className="block">{siteConfig.consultationTimings ?? "To be confirmed"}</span>
              <PendingTag label="Pending confirmation" className="mt-0.5 font-normal" />
            </ContactRow>
          )}

          <div className="flex w-full flex-col gap-6 md:flex-row md:flex-wrap md:gap-3">
            <Button
              href={telHref(siteConfig.phones.appointments.tel)}
              size="md"
              leadingIcon="/icons/phone-white.svg"
              className="h-14 w-full md:h-12 md:w-auto"
            >
              Call Now
            </Button>
            <Button
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="md"
              leadingIcon="/icons/icon-navigation.svg"
              className="h-14 w-full md:h-12 md:w-auto"
            >
              Get Directions
            </Button>
            {showWhatsApp && (
              <Button
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="md"
                leadingIcon="/icons/icon-whatsapp.svg"
                className="h-14 w-full md:h-12 md:w-auto"
              >
                WhatsApp
              </Button>
            )}
          </div>
          <div className="hidden md:block">
            <PendingTag label="WhatsApp shown only after number verification" />
          </div>
        </address>

        <MapPlaceholder />
      </div>
    </section>
  );
}
