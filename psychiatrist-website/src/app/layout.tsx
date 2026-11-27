import type { Metadata, Viewport } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
import { RevealObserver, revealBootScript } from "@/components/ui/RevealObserver";
import { BookingFlow } from "@/components/booking/BookingFlow";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const title = "Psychiatrist in Garhshankar | Dr. Abhinav Dhami, Ashok Hospital";
const description = siteConfig.description;

export const metadata: Metadata = {
  ...(siteConfig.url ? { metadataBase: new URL(siteConfig.url) } : {}),
  title: { default: title, template: "%s | Dr. Abhinav Dhami, Ashok Hospital" },
  description,
  applicationName: siteConfig.shortName,
  keywords: [
    "Dr. Abhinav Dhami",
    "Dr. Abhinav Dhami psychiatrist",
    "psychiatrist Garhshankar",
    "psychiatrist Punjab",
    "mental health consultation",
    "Ashok Hospital Garhshankar",
    "MD Psychiatry Punjab",
    "Dr. Abhinav psychiatrist",
  ],
  ...(siteConfig.url ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title,
    description,
    ...(siteConfig.url ? { url: siteConfig.url } : {}),
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, address: true },
  icons: { icon: "/icons/logo-mark.svg" },
};

export const viewport: Viewport = {
  themeColor: "#faf8f5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${dmSans.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBootScript }} />
      </head>
      <body className="min-h-dvh pb-[92px] md:pb-0">
        {children}
        <BookingFlow />
        <RevealObserver />
      </body>
    </html>
  );
}
