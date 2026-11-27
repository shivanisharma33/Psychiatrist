/**
 * Booking Flow content — verbatim from the Figma "Booking Flow / Desktop"
 * component set (Component Library) and its 17 screen variants.
 */
import { siteConfig } from "@/config/site";

export type BookingFor = "myself" | "family" | "someone";
export type ConsultationType = "first" | "followup" | "unsure";
export type Area = "mental" | "emotional" | "womens" | "notsure" | "private";
export type Preference = "visit" | "online" | "team";
export type PreferredTime = "morning" | "afternoon" | "evening" | "flexible";

export interface BookingAnswers {
  bookingFor: BookingFor | null;
  consultationType: ConsultationType | null;
  area: Area | null;
  topics: string[];
  preference: Preference | null;
  preferredDate: string | null; // YYYY-MM-DD
  preferredTime: PreferredTime | null;
  fullName: string;
  mobile: string;
  email: string;
  consent: boolean;
}

export const emptyAnswers: BookingAnswers = {
  bookingFor: null,
  consultationType: null,
  area: null,
  topics: [],
  preference: null,
  preferredDate: null,
  preferredTime: null,
  fullName: "",
  mobile: "",
  email: "",
  consent: false,
};

/** Screens in order. Steps 1–8 count towards progress; welcome/confirmation don't. */
export const SCREENS = [
  "welcome",
  "bookingFor",
  "consultationType",
  "area",
  "preference",
  "date",
  "time",
  "contact",
  "review",
  "confirmation",
] as const;
export type Screen = (typeof SCREENS)[number];

export const stepLabels = [
  "Who it's for",
  "Consultation type",
  "Area of support (optional)",
  "How to consult",
  "Preferred date",
  "Preferred time",
  "Contact details",
  "Review",
];

export const stepPercent = [13, 25, 38, 50, 63, 75, 88, 100];

export const reassurance = {
  default: "Reaching out is a meaningful first step.",
  welcome: "A little support can make a big difference.",
  confirmation: "Thank you for taking this step.",
  body: "A few simple questions — about two minutes. No account, no medical history.",
  privacy:
    "Appointment request only — not a medical assessment. Your answers are never shared with advertising platforms.",
};

export const welcome = {
  question: "Let's Find the Right Care for You.",
  helper: "A few simple steps to help you request a consultation with Dr. Abhinav Dhami.",
  facts: [
    { icon: "clock", text: "Takes about 2 minutes" },
    { icon: "user", text: "No account or login needed" },
    { icon: "shield-check", text: "An appointment request — not a medical assessment" },
  ],
  privacy:
    "We only ask what the appointment team needs to contact you. Please don't share medical details here. Nothing is sent until you confirm on the final step.",
  cta: "Get Started",
};

export interface Option<T extends string> {
  value: T;
  title: string;
  description?: string;
  icon?: string;
  disabled?: boolean;
}

export const bookingForQ = {
  question: "Who are you booking for?",
  helper: "Choose one.",
  options: [
    { value: "myself", icon: "user", title: "Myself", description: "I'm requesting an appointment for myself." },
    {
      value: "family",
      icon: "users",
      title: "A family member",
      description: "For example a parent, partner or child.",
    },
    { value: "someone", icon: "heart", title: "Someone else", description: "A friend or someone you support." },
  ] satisfies Option<BookingFor>[],
  note: "Please make sure they know about and agree to this request. We'll only ask for contact details — never their health information. For a child, a parent or guardian should make the request.",
};

export const consultationTypeQ = {
  question: "Is this your first consultation with Dr. Abhinav Dhami?",
  helper: "No patient account needed.",
  options: [
    { value: "first", title: "Yes, this is my first consultation." },
    { value: "followup", title: "No, I am booking a follow-up." },
    { value: "unsure", title: "I'm not sure." },
  ] satisfies Option<ConsultationType>[],
};

export const areaQ = {
  question: "What would you like support with?",
  helper: "Optional — this only helps the team prepare. It is not a diagnosis.",
  options: [
    { value: "mental", icon: "help", title: "Mental Health", description: "Thoughts, feelings and mental well-being" },
    {
      value: "emotional",
      icon: "sun",
      title: "Emotional & Behavioural Health",
      description: "Stress, sleep, anger and everyday coping",
    },
    {
      value: "womens",
      icon: "heart",
      title: "Women's Mental Health",
      description: "Mental health through every stage of life",
    },
    { value: "notsure", icon: "compass", title: "I'm not sure yet", description: "We'll help you work it out" },
    {
      value: "private",
      icon: "message",
      title: "Prefer to discuss with the doctor",
      description: "Keep it private until your consultation",
    },
  ] satisfies Option<Area>[],
  topicsLabel: "Anything specific? (optional · general topics only)",
  skip: "Skip this question",
};

/** General topic chips per area (Figma 04b uses the Mental Health set; the
 *  Emotional set mirrors the Emotional & Behavioural Health card topics). */
export const areaTopics: Partial<Record<Area, string[]>> = {
  mental: [
    "Anxiety",
    "Depression",
    "OCD",
    "Bipolar disorder",
    "ADHD",
    "Psychosis & schizophrenia",
    "Psychiatric consultation",
  ],
  emotional: ["Stress", "Anger management", "Emotional regulation", "Sleep difficulties", "Addiction concerns"],
};

export const preferenceQ = {
  question: "How would you prefer to consult?",
  helper: "Only options currently offered can be selected.",
  options: [
    {
      value: "visit",
      icon: "map-pin",
      title: "Visit Ashok Hospital",
      description: "In-person consultation at Garhshankar, Punjab.",
    },
    {
      value: "online" as Preference,
      icon: "video",
      title: "Online Consultation",
      description: "Secure video or phone consultation from your home.",
    },
    {
      value: "team",
      icon: "headset",
      title: "Speak With the Appointment Team",
      description: "Get assistance arranging your consultation.",
    },
  ] as Option<Preference>[],
};

export const dateQ = {
  question: "Choose Your Preferred Appointment Date.",
  helper: "This is a preference — the appointment team will confirm availability.",
  note: "Past dates are unavailable. Your preferred date is a request — the appointment team confirms availability.",
  panelLabel: "Your preferred date",
  panelNote: "Past dates can't be selected. Live availability is not connected yet.",
};

export const timeQ = {
  question: "What Time Works for You?",
  helper: "Preferred time window — not a confirmed appointment slot.",
  options: [
    { value: "morning", title: "Morning", description: "Before noon" },
    { value: "afternoon", title: "Afternoon", description: "Noon to late afternoon" },
    { value: "evening", title: "Evening", description: "Late afternoon onwards" },
    { value: "flexible", title: "Flexible timing", description: "Any time that suits the team" },
  ] satisfies Option<PreferredTime>[],
  note: "The appointment team will contact you to confirm your exact appointment slot.",
};

export const contactQ = {
  question: "Almost There.",
  helper: "Share your contact details so our appointment team can reach you.",
  mobileHelp: "We'll only use this to arrange your appointment.",
  consent: "I agree to be contacted by Ashok Hospital about this appointment request and have read the Privacy Policy.",
  note: "We never ask for ID, medical documents, medication or detailed health history here.",
  cta: "Review Request",
  errorTitle: (n: number) => `Please check ${n} ${n === 1 ? "detail" : "details"} below.`,
  errorBody: "Fix the highlighted fields, then continue.",
};

export const reviewQ = {
  question: "Review Your Appointment Request.",
  helper: "Check your answers. Nothing is sent until you confirm.",
  note: "Your appointment is subject to confirmation by the hospital appointment team.",
  confirm: "Confirm Appointment Request",
  sending: "Sending your request…",
  back: "Go Back",
  errorTitle: "We couldn't submit your request.",
  errorBody: `Please try again or call our appointment team at ${siteConfig.phones.appointments.display}.`,
  offlineTitle: "You appear to be offline.",
  offlineBody: `Your answers are still here. Reconnect and try again, or call ${siteConfig.phones.appointments.display}.`,
  retry: "Try Again",
  devTitle: "Not sent — development mode",
  devBody: `No delivery channel is configured, so this request was not sent to the hospital. To request an appointment now, please call ${siteConfig.phones.appointments.display}.`,
};

export const confirmationQ = {
  question: "Thank You for Reaching Out.",
  helper: "Your appointment request has been received. Our team will contact you to confirm the consultation details.",
  notConfirmed: "This is a request — your appointment is confirmed only when the team contacts you.",
  primary: "Return to Website",
  call: "Call Appointment Team",
  directions: "Get Directions",
};

export const exitQ = {
  title: "Leave your appointment request?",
  body: "Your answers will be cleared. Nothing has been sent yet.",
  keep: "Keep Going",
  leave: "Leave Form",
};

export const labelOf = {
  bookingFor: Object.fromEntries(bookingForQ.options.map((o) => [o.value, o.title])) as Record<string, string>,
  consultationType: { first: "First consultation", followup: "Follow-up", unsure: "Not sure" } as Record<
    string,
    string
  >,
  area: Object.fromEntries(areaQ.options.map((o) => [o.value, o.title])) as Record<string, string>,
  preference: { visit: "Visit Ashok Hospital", online: "Online Consultation", team: "Speak With the Appointment Team" } as Record<string, string>,
  preferredTime: Object.fromEntries(timeQ.options.map((o) => [o.value, o.title])) as Record<string, string>,
};

export const lucide = (name: string, color = "brand") => `/icons/lucide/${color}/${name}.svg`;
