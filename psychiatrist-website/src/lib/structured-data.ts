import { siteConfig } from "@/config/site";

/**
 * Local SEO structured data. Only verified facts from the design are used
 * (name, role, address, phone numbers). Credentials, opening hours, ratings
 * and similar fields are intentionally omitted until verified by the hospital.
 */
export function buildStructuredData() {
  const base = siteConfig.url ?? undefined;
  const address = {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.locality,
    addressRegion: siteConfig.address.region,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.country,
  };

  const hospitalId = base ? `${base}/#hospital` : "#hospital";
  const physicianId = base ? `${base}/#physician` : "#physician";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Hospital", "MedicalClinic"],
        "@id": hospitalId,
        name: siteConfig.hospital,
        address,
        telephone: siteConfig.phones.hospital.tel,
        ...(base ? { url: base } : {}),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "appointments",
          telephone: siteConfig.phones.appointments.tel,
          areaServed: "IN",
          availableLanguage: ["en"],
        },
      },
      {
        "@type": "Physician",
        "@id": physicianId,
        name: "Dr. Abhinav Dhami",
        medicalSpecialty: "Psychiatric",
        jobTitle: "Psychiatrist",
        description:
          "Psychiatrist with 10 years of clinical experience in mental health and psychiatry (Ex-Assistant Professor).",
        image: base ? `${base}/images/dr-abhinav-dhami.jpg` : "/images/dr-abhinav-dhami.jpg",
        address,
        telephone: siteConfig.phones.appointments.tel,
        worksFor: { "@id": hospitalId },
        ...(base ? { url: base } : {}),
      },
    ],
  };
}
