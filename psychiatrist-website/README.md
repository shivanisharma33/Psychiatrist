# Dr. Abhinav Dhami | MD Psychiatry — Psychiatrist at Ashok Hospital (landing page)

A Next.js build of the Figma file **Mental Health → "06 — Master Landing Page Desktop"**, with the
**07 Tablet (768)** and **08 Mobile (390)** frames used for the responsive layouts.

## Stack

- Next.js 16 (App Router, React Server Components, Turbopack), React 19, TypeScript (strict)
- Tailwind CSS v4 with the Figma design tokens in `src/app/globals.css`
- `next/font` (DM Sans with the `opsz` axis, Plus Jakarta Sans), `next/image` for every original SVG asset
- React Hook Form + Zod (shared schema used by both the client and the API route)
- Playwright + axe-core for functional, responsive and accessibility tests

## Scripts

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run start        # serve the production build
npm run typecheck    # tsc --noEmit
npm run lint         # ESLint
npm run test         # Playwright (starts `next start` on :3100; run `npm run build` first)
npm run qa           # all of the above
```

First test run: `npx playwright install chromium`.

## Structure

```
src/
  app/            layout (fonts, metadata), page, sitemap.ts, robots.ts, not-found, api/appointments
  components/
    layout/       Header, MobileNavigation, Footer, FloatingContact, MobileStickyCTA
    sections/     Hero … FinalCTA (one file per Figma section)
    forms/        AppointmentForm, GuidedCareForm
    ui/           Button, Icon, SectionHeading, Tabs, Dialog, PendingTag, TextLink, Wordmark
  config/site.ts  contact details, feature flags (review mode, WhatsApp)
  data/content.ts all copy, taken verbatim from Figma
  schemas/        Zod appointment schema
  lib/            rate limiter, delivery adapter, structured data
public/icons, public/illustrations   original SVG exports from Figma
tests/            Playwright specs
```

## Configuration (`.env.example`)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production origin. Enables the canonical URL, OG url and absolute sitemap URLs. |
| `NEXT_PUBLIC_SHOW_PENDING_CONTENT` | `true` (default) shows the Figma review flags. **Set to `false` before launch.** |
| `NEXT_PUBLIC_WHATSAPP_VERIFIED` | Shows WhatsApp buttons in production once the number is verified. |
| `NEXT_PUBLIC_MAPS_EMBED_URL` | Embed URL from the verified Google Business listing (click-to-load map). |
| `APPOINTMENT_WEBHOOK_URL` / `_SECRET` | Hospital-controlled endpoint that receives appointment requests. |

## Features

- **Booking Flow** (Figma "Booking Flow / Desktop"): a full-screen modal with one question per screen. The screens are Welcome, Who it's for, Consultation type, Area of support (optional, with topic chips), How to consult, Preferred date (calendar, past dates blocked), Preferred time, Contact details, Review (with Edit) and Confirmation. It also has submitting, error, offline and exit-confirmation states. Letter keys A–E select an option and Enter continues. Every booking CTA opens it, via `/#book` links or `openBooking()`. Service CTAs open it at step 3 with the category pre-selected. Answers stay in memory and are sent only on confirm; Confirmation appears only after real delivery.
- **Concern tabs**: keyboard support, `/#concerns-<category>` deep links; category cards open the matching tab.
- **FAQ accordion** with category tabs, and **service dialogs** (Learn more, the professional profile).
- **Wellness tools**: a breathing pacer, 5-4-3-2-1 grounding, body-area relaxation with a gentle timer, and private reflection prompts. Notes are never stored.
- **Click-to-load Google map**, `tel:` links, and WhatsApp (once verified).
- **Navigation**: sticky header with scroll-spy, an accessible Our Care dropdown, a mobile menu, a mobile sticky CTA and desktop floating contact buttons.
- **Motion**: subtle scroll reveals, hover lifts, tab and dialog fades. All of it is switched off under `prefers-reduced-motion`, and content stays visible without JavaScript.
- **Legal pages**: `/privacy-policy`, `/medical-disclaimer`, `/terms-of-use`, `/accessibility` (drafts pending legal review).

## Appointment flow — development-only until configured

`POST /api/appointments` validates with the same Zod schema as the client: name, Indian mobile
(10 digits, 6–9), date from today (IST) up to one year ahead, and consent. It also has a honeypot,
a 4 KB body limit, `no-store` responses and an in-memory rate limit of 5 requests per 10 minutes per IP.

**No delivery channel is connected by default.** Configure one of: `APPOINTMENT_WEBHOOK_URL` (hospital endpoint), `RESEND_API_KEY` + `APPOINTMENT_EMAIL_TO` (email), or `APPOINTMENT_DELIVERY=file` (local JSONL; also used by the test suite). Until then the API responds
`202 { mode: "development", delivered: false }`. The form then shows a clearly labelled
"Not sent — development mode" notice with the phone number. "Request received" is only shown
after a real 2xx `delivered: true` response, and even then it says the appointment is not yet confirmed.
Personal data is never put in URLs, logged or sent to analytics.

For serverless or multi-instance hosting, replace the in-memory store in `src/lib/rate-limit.ts`
with a shared one (e.g. Redis).

## Before launch (from the Figma annotations)

- Set `NEXT_PUBLIC_SHOW_PENDING_CONTENT=false`. This hides pending tags, unverified credential
  slots, the bio placeholder, the Sexual and Women's Health guided-care options, unanswered FAQs and WhatsApp.
- Supply verified credentials in `src/data/content.ts` (`credentials[].value`), a real portrait,
  consultation timings (`siteConfig.consultationTimings`) and the approved biography.
- Legal pages (Privacy Policy, Medical Disclaimer, Terms, Accessibility) are text-only in the footer
  until the pages exist.
- All clinical copy still needs professional approval, per the design notes.
