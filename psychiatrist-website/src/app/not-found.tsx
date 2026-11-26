import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";
import { siteConfig, telHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-canvas px-5 text-center">
      <Wordmark />
      <p className="t-eyebrow">Error 404</p>
      <h1 className="t-h2 max-w-[560px]">We couldn&apos;t find that page.</h1>
      <p className="max-w-[480px] t-body text-secondary">
        The page may have moved. You can return to the home page or call the appointment team.
      </p>
      <div className="flex flex-col gap-3 md:flex-row">
        <Button href="/" trailingIcon="/icons/arrow-right-white.svg">
          Back to home
        </Button>
        <Button
          href={telHref(siteConfig.phones.appointments.tel)}
          variant="secondary"
          leadingIcon="/icons/phone-brand.svg"
        >
          Call {siteConfig.phones.appointments.display}
        </Button>
      </div>
    </main>
  );
}
