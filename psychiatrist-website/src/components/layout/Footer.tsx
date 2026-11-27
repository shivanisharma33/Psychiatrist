import Link from "next/link";
import { siteConfig, telHref } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { Wordmark } from "@/components/ui/Wordmark";
import { legalPages } from "./legalPages";
import { BookingLink } from "@/components/booking/BookingLink";

const linkCls = "t-small text-on-dark-muted transition-colors duration-150 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="bg-dark pt-14 pb-10 md:pt-20">
      <div className="container-site flex flex-col gap-12">
        <div className="flex flex-col gap-10 md:flex-row md:flex-wrap md:gap-12 xl:flex-nowrap">
          <div className="flex flex-col gap-4 md:w-full xl:w-[360px] xl:min-w-0">
            <Wordmark onDark />
            <p className="t-body-strong text-white">Dr. Abhinav Dhami | MD Psychiatry</p>
            <p className="t-small text-on-dark-muted">
              Psychiatrist at Ashok Hospital, Garhshankar. A comfortable space to talk about health and connect with
              appropriate professional care.
            </p>
          </div>

          <nav aria-label="Our care" className="flex flex-col gap-3 xl:w-[220px] xl:min-w-0">
            <p className="t-body-strong text-white">Our Care</p>
            <Link href="/#care-mental" className={linkCls}>
              Mental Health
            </Link>
            <Link href="/#care-sexual" className={linkCls}>
              Emotional Well-being
            </Link>
            <Link href="/#care-womens" className={linkCls}>
              Women&apos;s Mental Health
            </Link>
          </nav>

          <nav aria-label="Explore" className="flex flex-col gap-3 xl:w-[200px] xl:min-w-0">
            <p className="t-body-strong text-white">Explore</p>
            <Link href="/#about-doctor" className={linkCls}>
              About Doctor
            </Link>
            <Link href="/#how-it-works" className={linkCls}>
              How It Works
            </Link>
            <Link href="/#faqs" className={linkCls}>
              FAQs
            </Link>
            <BookingLink className={linkCls}>Book Appointment</BookingLink>
          </nav>

          <div className="flex flex-col gap-3 xl:w-[320px] xl:min-w-0">
            <p className="t-body-strong text-white">Visit</p>
            <address className="t-small text-on-dark-muted not-italic">
              Ashok Hospital, {siteConfig.address.display}
            </address>
            <a href={telHref(siteConfig.phones.appointments.tel)} className={linkCls}>
              Appointments: {siteConfig.phones.appointments.display}
            </a>
            <a href={telHref(siteConfig.phones.hospital.tel)} className={linkCls}>
              Hospital: {siteConfig.phones.hospital.display}
            </a>
            <p className="t-small text-on-dark-muted">
              Consultation timings: {siteConfig.consultationTimings ?? "By Appointment"}
            </p>
          </div>
        </div>

        {/* Emergency disclaimer — always visible. */}
        <div className="flex items-start gap-3 rounded-card-sm border border-on-dark-muted bg-white/[0.06] p-5">
          <Icon src="/icons/icon-alert-20.svg" size={20} className="mt-px" />
          <p className="t-small text-white">
            This website provides general healthcare information and appointment enquiries. It is not an emergency
            medical service. For immediate medical danger, contact local emergency services or visit the nearest
            emergency department. The appointment number is not an emergency helpline.
          </p>
        </div>

        <hr className="h-px border-0 bg-on-dark-muted" />
        <div className="flex flex-col gap-4 t-small text-on-dark-muted md:flex-row md:items-center md:justify-between md:gap-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-medium">
            {legalPages.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors duration-150 hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>© 2026 Ashok Hospital, Garhshankar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
