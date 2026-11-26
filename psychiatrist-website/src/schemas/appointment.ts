import { z } from "zod";

/** Returns today's date as YYYY-MM-DD in Indian Standard Time. */
export function todayIST(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Furthest bookable date (1 year ahead) to catch obvious typos. */
export function maxBookableDate(now: Date = new Date()): string {
  const d = new Date(now);
  d.setFullYear(d.getFullYear() + 1);
  return todayIST(d);
}

const NAME_RE = /^[\p{L}][\p{L}\p{M}' .-]*$/u;
/** Indian mobile: 10 digits starting 6–9 (the +91 prefix is fixed in the UI). */
export const INDIAN_MOBILE_RE = /^[6-9]\d{9}$/;

export function normaliseMobile(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** General topic chips offered in the Booking Flow (never free-text symptoms). */
export const BOOKING_TOPICS = [
  "Anxiety",
  "Depression",
  "OCD",
  "Bipolar disorder",
  "ADHD",
  "Psychosis & schizophrenia",
  "Psychiatric consultation",
  "Stress",
  "Anger management",
  "Emotional regulation",
  "Sleep difficulties",
  "Addiction concerns",
] as const;

export const appointmentSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Please enter your full name.")
    .min(2, "Please enter your full name (at least 2 letters).")
    .max(80, "Please keep your name under 80 characters.")
    .regex(NAME_RE, "Please use letters only — no numbers or symbols."),
  mobile: z
    .string()
    .trim()
    .min(1, "Please enter your mobile number.")
    .transform(normaliseMobile)
    .refine((v) => INDIAN_MOBILE_RE.test(v), {
      message: "Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9.",
    }),
  preferredDate: z
    .string()
    .min(1, "Please choose a preferred date.")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date.")
    .refine((v) => v >= todayIST(), { message: "Please choose today or a future date." })
    .refine((v) => v <= maxBookableDate(), { message: "Please choose a date within the next year." }),
  consent: z.literal(true, {
    error: "Please confirm you agree to be contacted about this request.",
  }),
  email: z
    .string()
    .trim()
    .max(120, "Please keep your email under 120 characters.")
    .refine((v) => v === "" || EMAIL_RE.test(v), { message: "Enter a valid email address, or leave it blank." })
    .optional(),
  /* Booking Flow answers (Figma "Booking Flow"). Kept in memory on the client and
     only sent with the request — never to analytics or advertising platforms. */
  bookingFor: z.enum(["myself", "family", "someone"]).optional(),
  consultationType: z.enum(["first", "followup", "unsure"]).optional(),
  area: z.enum(["mental", "emotional", "womens", "notsure", "private"]).optional(),
  topics: z.array(z.enum(BOOKING_TOPICS)).max(BOOKING_TOPICS.length).optional(),
  preference: z.enum(["visit", "online", "team"]).optional(),
  preferredTime: z.enum(["morning", "afternoon", "evening", "flexible"]).optional(),
  /** Honeypot — must stay empty. */
  company: z.string().max(0).optional().or(z.literal("")),
});

export type AppointmentInput = z.input<typeof appointmentSchema>;
export type AppointmentData = z.output<typeof appointmentSchema>;
