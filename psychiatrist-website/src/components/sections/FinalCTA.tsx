import Image from "next/image";
import { siteConfig, telHref } from "@/config/site";
import { Button } from "@/components/ui/Button";

/** "13 Final Conversion" — indigo block. */
export function FinalCTA() {
  return (
    <section aria-labelledby="final-heading" className="bg-brand section-y xl:py-[104px]">
      <div className="container-site flex flex-col items-start gap-6 md:gap-8 xl:flex-row xl:items-center xl:gap-16">
        <div data-reveal className="flex min-w-0 flex-1 flex-col items-start gap-6">
          <h2 id="final-heading" className="t-h2 text-white">
            Your Health Deserves a Conversation.
          </h2>
          <p className="t-body text-mental md:t-body-lg">Take the first step towards appropriate professional care.</p>
          <div className="flex w-full flex-col gap-6 md:w-auto md:flex-row md:gap-3">
            <Button
              href="/#book"
              variant="on-dark"
              trailingIcon="/icons/arrow-right-brand-20.svg"
              className="w-full md:w-auto"
            >
              Book a Consultation
            </Button>
            <Button
              href={telHref(siteConfig.phones.appointments.tel)}
              variant="outline-on-dark"
              leadingIcon="/icons/phone-white.svg"
              className="w-full md:w-auto"
            >
              Call {siteConfig.phones.appointments.display}
            </Button>
          </div>
        </div>
        <Image
          src="/illustrations/final-cta.svg"
          alt=""
          width={420}
          height={320}
          unoptimized
          className="h-[229px] w-[300px] max-w-none md:h-[320px] md:w-[420px] xl:shrink-0"
        />
      </div>
    </section>
  );
}
