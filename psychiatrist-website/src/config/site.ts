/**
 * Central site configuration.
 *
 * Only values that appear in the approved Figma design are stored here.
 * Nothing in this file is invented: unknown/unverified values are `null`
 * and are rendered as "pending" (review mode) or hidden (production mode).
 */

function readBool(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value === "") return fallback;
  return value === "true" || value === "1";
}

export const siteConfig = {
  name: "Dr. Abhinav — Psychiatrist at Ashok Hospital",
  shortName: "Dr. Abhinav",
  hospital: "Ashok Hospital",
  description:
    "From everyday stress to complex mental health concerns, find professional care in a space where you can speak openly. Book a consultation with Dr. Abhinav, Psychiatrist at Ashok Hospital, Garhshankar, Punjab.",
  /** Canonical production URL. Leave unset until the domain is confirmed. */
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || null,
  locale: "en_IN",
  address: {
    street: "Near Civil Hospital",
    locality: "Garhshankar",
    region: "Punjab",
    postalCode: "144527",
    country: "IN",
    display: "Near Civil Hospital, Garhshankar, Punjab 144527, India",
  },
  phones: {
    appointments: { display: "+91 99968 42994", tel: "+919996842994" },
    hospital: { display: "+91 98140 73717", tel: "+919814073717" },
  },
  /** WhatsApp is shown only after the number is verified for WhatsApp (Figma note). */
  whatsapp: {
    number: "919996842994",
    verified: readBool(process.env.NEXT_PUBLIC_WHATSAPP_VERIFIED, false),
  },
  /** Consultation timings are pending confirmation in the design. */
  consultationTimings: null as string | null,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ashok+Hospital+Near+Civil+Hospital+Garhshankar+Punjab+144527",
  /** Click-to-load embed. Override with the verified Google Business embed URL. */
  mapsEmbedUrl:
    process.env.NEXT_PUBLIC_MAPS_EMBED_URL ||
    "https://www.google.com/maps?q=Ashok+Hospital,+Near+Civil+Hospital,+Garhshankar,+Punjab+144527&output=embed",
} as const;

/**
 * Review mode renders the Figma "Pending" review flags, pending credential
 * slots and unverified channels exactly as in the design.
 *
 * The design marks these as "Figma-only review flags — never ship to
 * production", so set NEXT_PUBLIC_SHOW_PENDING_CONTENT=false for launch.
 * Defaults to `true` so the build matches the approved Figma design 1:1.
 */
export const showPendingContent = readBool(process.env.NEXT_PUBLIC_SHOW_PENDING_CONTENT, true);

export const showWhatsApp = siteConfig.whatsapp.verified || showPendingContent;

export const whatsappHref = `https://wa.me/${siteConfig.whatsapp.number}`;
export const telHref = (tel: string) => `tel:${tel}`;
