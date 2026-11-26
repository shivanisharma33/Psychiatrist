import Link from "next/link";
import type { Metadata } from "next";
import { canonical } from "@/lib/canonical";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using this website and its appointment request form.",
  ...canonical("/terms-of-use"),
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <section className="flex flex-col gap-3">
        <h2>Appointment requests</h2>
        <p>
          Submitting the form is a request, not a confirmed appointment. The appointment team will contact you to
          confirm availability and consultation details.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>Use of information</h2>
        <p>
          Content on this website is general information and is not a substitute for a consultation with a qualified
          healthcare professional. See the <Link href="/medical-disclaimer">Medical Disclaimer</Link> and{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
