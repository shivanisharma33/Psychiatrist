import type { ReactNode } from "react";
import { siteConfig, telHref } from "@/config/site";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileStickyCTA } from "./MobileStickyCTA";

/** Shared layout for legal/policy pages, using the site's existing typography. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="bg-canvas outline-none section-y">
        <article className="container-site flex max-w-[880px]! flex-col gap-6">
          <p className="t-eyebrow">Ashok Hospital · Dr. Abhinav Dhami</p>
          <h1 className="t-h2">{title}</h1>
          <p className="rounded-input border border-warning bg-warning-bg p-3 t-small text-ink">
            Draft pending legal review. This page will be updated with the hospital&apos;s approved wording before
            launch.
          </p>
          <div className="flex flex-col gap-6 t-body text-secondary [&_a]:font-medium [&_a]:text-brand [&_a]:underline [&_h2]:t-card-heading-sm [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
            {children}
          </div>
          <p className="t-small text-secondary">
            Questions about this page? Call the appointment team on{" "}
            <a className="font-medium text-brand underline" href={telHref(siteConfig.phones.appointments.tel)}>
              {siteConfig.phones.appointments.display}
            </a>
            .
          </p>
        </article>
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
