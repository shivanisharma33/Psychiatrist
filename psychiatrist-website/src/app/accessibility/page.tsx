import type { Metadata } from "next";
import { canonical } from "@/lib/canonical";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Our approach to making this website usable for everyone.",
  ...canonical("/accessibility"),
};

export default function AccessibilityPage() {
  return (
    <LegalPage title="Accessibility">
      <section className="flex flex-col gap-3">
        <h2>Our approach</h2>
        <p>We aim for this website to meet WCAG 2.2 Level AA. It is designed to work with:</p>
        <ul>
          <li>
            Keyboard-only navigation, with a &ldquo;Skip to main content&rdquo; link and visible focus indicators.
          </li>
          <li>Screen readers — headings, labelled form fields, announced errors and accessible dialogs.</li>
          <li>Reduced-motion preferences — animations are switched off when your device requests it.</li>
          <li>Zoom and small screens down to 320 px wide.</li>
        </ul>
      </section>
      <section className="flex flex-col gap-3">
        <h2>Need help?</h2>
        <p>
          If any part of this website is difficult to use, please call the appointment team and we will help you request
          an appointment by phone.
        </p>
      </section>
    </LegalPage>
  );
}
