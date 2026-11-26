import type { Metadata } from "next";
import { canonical } from "@/lib/canonical";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How appointment requests made through this website are handled.",
  ...canonical("/privacy-policy"),
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <section className="flex flex-col gap-3">
        <h2>What we collect</h2>
        <p>
          When you request an appointment we ask only for your full name, mobile number, a preferred appointment date
          and your consent to be contacted. We do not ask for symptoms, diagnoses or other medical details — please do
          not include sensitive medical information in appointment enquiries.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>How it is used</h2>
        <p>
          Your details are used only to arrange your care: the appointment team uses them to contact you and confirm
          availability.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>What we do not do</h2>
        <ul>
          <li>
            Your choices in the guided care tool stay in your browser and are not sent to analytics or advertising
            platforms.
          </li>
          <li>Personal details are never placed in page addresses (URLs).</li>
          <li>Wellness exercise notes stay on your device and are cleared when you close the exercise.</li>
          <li>The map only loads from Google after you choose &ldquo;Load map&rdquo;.</li>
        </ul>
      </section>
    </LegalPage>
  );
}
