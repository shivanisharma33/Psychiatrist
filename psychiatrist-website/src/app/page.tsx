import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { MobileStickyCTA } from "@/components/layout/MobileStickyCTA";
import { Hero } from "@/components/sections/Hero";
import { TrustIndicators } from "@/components/sections/TrustIndicators";
import { HealthcareCategories } from "@/components/sections/HealthcareCategories";
import { HealthcareConcerns } from "@/components/sections/HealthcareConcerns";
import { GuidedCare } from "@/components/sections/GuidedCare";
import { ConsultationProcess } from "@/components/sections/ConsultationProcess";
import { DoctorProfile } from "@/components/sections/DoctorProfile";
import { HealthWithoutHesitation } from "@/components/sections/HealthWithoutHesitation";
import { EverydayWellness } from "@/components/sections/EverydayWellness";
import { FAQ } from "@/components/sections/FAQ";
import { ContactLocation } from "@/components/sections/ContactLocation";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { buildStructuredData } from "@/lib/structured-data";

export default function HomePage() {
  const jsonLd = buildStructuredData();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <TrustIndicators />
        <HealthcareCategories />
        <HealthcareConcerns />
        <GuidedCare />
        <ConsultationProcess />
        <DoctorProfile />
        <HealthWithoutHesitation />
        <EverydayWellness />
        <FAQ />
        <ContactLocation />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingContact />
      <MobileStickyCTA />
    </>
  );
}
