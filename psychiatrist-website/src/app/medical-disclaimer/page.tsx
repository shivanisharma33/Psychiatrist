import type { Metadata } from "next";
import { canonical } from "@/lib/canonical";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Medical Disclaimer",
  description: "This website provides general healthcare information and appointment enquiries only.",
  ...canonical("/medical-disclaimer"),
};

export default function MedicalDisclaimerPage() {
  return (
    <LegalPage title="Medical Disclaimer">
      <section className="flex flex-col gap-3">
        <h2>General information only</h2>
        <p>
          This website provides general healthcare information and appointment enquiries. Descriptions of concerns are
          general information, not a diagnosis. The guided care tool is a care-navigation tool, not a diagnostic
          assessment.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>Not an emergency service</h2>
        <p>
          This website is not an emergency medical service. For immediate medical danger, contact local emergency
          services or visit the nearest emergency department. The appointment number is not an emergency helpline.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>Wellness exercises</h2>
        <p>
          The exercises are general wellness resources. They do not replace professional medical assessment, psychiatric
          care or treatment. You can stop at any time.
        </p>
      </section>
    </LegalPage>
  );
}
