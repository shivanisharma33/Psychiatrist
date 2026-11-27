/**
 * All copy is taken verbatim from the Figma file
 * (06 — Master Landing Page Desktop / 08 — Mobile, and the campaign pages
 * 09–11 for the Emotional Well-being and Women's Mental Health tabs).
 * The internal category id "sexual" is the Emotional & Behavioural Health slot.
 */
import type { CategoryId, CategoryMeta, Concern, FaqItem } from "@/types/content";

export const categories: Record<CategoryId, CategoryMeta> = {
  mental: {
    id: "mental",
    label: "Mental Health",
    glyph: "/icons/glyph-mental.svg",
    glyphOnBrand: "/icons/tab-glyph-mental-white.svg",
    bgClass: "bg-mental",
  },
  sexual: {
    id: "sexual",
    label: "Emotional Well-being",
    glyph: "/icons/glyph-emotional.svg",
    glyphOnBrand: "/icons/glyph-emotional.svg",
    bgClass: "bg-sexual",
  },
  womens: {
    id: "womens",
    label: "Women's Mental Health",
    glyph: "/icons/glyph-womens.svg",
    glyphOnBrand: "/icons/glyph-womens.svg",
    bgClass: "bg-womens",
  },
};

export const categoryOrder: CategoryId[] = ["mental", "sexual", "womens"];

export const trustPrinciples = [
  {
    icon: "/icons/icon-stethoscope.svg",
    title: "Professional Guidance",
    body: "Consultations with a qualified psychiatrist at Ashok Hospital.",
    bodyMobile: "Consultations with a qualified psychiatrist.",
  },
  {
    icon: "/icons/icon-lock-24.svg",
    title: "Respect for Privacy",
    body: "Your details are used only to arrange your care.",
    bodyMobile: "Details used only to arrange care.",
  },
  {
    icon: "/icons/icon-heart.svg",
    title: "No Judgement",
    body: "A respectful space for personal and sensitive concerns.",
    bodyMobile: "A respectful space for personal concerns.",
  },
  {
    icon: "/icons/icon-sprout.svg",
    title: "Care at Your Pace",
    body: "Explore options and decide on next steps in your own time.",
    bodyMobile: "Decide next steps in your own time.",
  },
];

export const categoryCards: {
  id: CategoryId;
  illustration: string;
  description: string;
  topics: string[];
  pending: string | null;
  cta: string;
  /** Overrides for cards whose Figma content differs from the category meta. */
  title?: string;
  glyph?: string;
  alt?: string;
  more?: string;
  href?: string;
}[] = [
  {
    id: "mental",
    illustration: "/illustrations/mental.svg",
    description: "Professional guidance for your thoughts, feelings and mental well-being.",
    topics: ["Anxiety", "Depression", "OCD", "Bipolar disorder", "Psychiatric consultation"],
    more: "+2 more",
    pending: null,
    cta: "Explore Mental Health",
  },
  // Updated in Figma: "Emotional & Behavioural Health" replaces the Sexual Health card.
  {
    id: "sexual",
    title: "Emotional & Behavioural Health",
    glyph: "/icons/glyph-emotional.svg",
    illustration: "/illustrations/emotional.svg",
    alt: "Illustration of a calm figure with a balanced stone cairn, the sun behind a cloud and gentle waves",
    description: "Understand your emotions, manage everyday challenges and explore healthier ways of coping.",
    topics: ["Stress", "Anger management", "Emotional regulation", "Sleep difficulties", "Addiction concerns"],
    more: "+2 more",
    pending: null,
    cta: "Explore Emotional Well-being",
  },
  {
    id: "womens",
    illustration: "/illustrations/womens.svg",
    description: "Mental and emotional health support through different stages of life.",
    topics: [
      "Pregnancy-related anxiety",
      "Postpartum mental health",
      "Premenstrual mood changes",
      "Menopause-related emotional concerns",
      "Stress and emotional well-being",
    ],
    more: "+1 more",
    pending: null,
    cta: "Explore Women's Mental Health",
  },
];

export const concerns: Record<CategoryId, Concern[]> = {
  mental: [
    {
      title: "Anxiety",
      description: "Persistent worry, nervousness or fear that may affect everyday life.",
      icon: "/icons/lucide/brand/activity.svg",
    },
    {
      title: "Depression",
      description: "Ongoing low mood, loss of interest or emotional difficulties.",
      icon: "/icons/lucide/brand/cloud.svg",
    },
    {
      title: "OCD",
      description: "Unwanted recurring thoughts or repetitive behaviours.",
      icon: "/icons/lucide/brand/repeat.svg",
    },
    {
      title: "Bipolar Disorder",
      description: "Significant changes in mood, energy and activity.",
      icon: "/icons/lucide/brand/waves.svg",
    },
    {
      title: "ADHD",
      description: "Concerns involving attention, impulsivity or everyday organization.",
      icon: "/icons/lucide/brand/target.svg",
    },
    {
      title: "Psychosis & Schizophrenia",
      description: "Changes in thinking, perception or behaviour that may need professional assessment.",
      icon: "/icons/lucide/brand/eye.svg",
    },
    {
      title: "Psychiatric Consultation",
      description: "A conversation to understand your concerns and discuss appropriate care options.",
      icon: "/icons/lucide/brand/stethoscope.svg",
    },
    {
      title: "Not Sure Where to Start?",
      description: "Answer a few booking questions — the appointment team will guide you.",
      icon: "/icons/lucide/brand/compass.svg",
      action: "booking",
    },
  ],
  sexual: [
    {
      title: "Stress",
      description: "Feeling overwhelmed by everyday responsibilities or life changes.",
      icon: "/icons/lucide/emotional/layers.svg",
    },
    {
      title: "Anger Management",
      description: "Frequent irritability or anger that feels hard to manage.",
      icon: "/icons/lucide/emotional/activity.svg",
    },
    {
      title: "Emotional Regulation",
      description: "Strong emotions that feel difficult to understand or settle.",
      icon: "/icons/lucide/emotional/waves.svg",
    },
    {
      title: "Sleep Difficulties",
      description: "Trouble falling asleep, staying asleep or feeling rested.",
      icon: "/icons/lucide/emotional/moon.svg",
    },
    {
      title: "Addiction Concerns",
      description: "Support in understanding substance use and related behaviours.",
      icon: "/icons/lucide/emotional/life-buoy.svg",
    },
    {
      title: "Grief and Loss",
      description: "Emotional difficulties after a loss or a major life change.",
      icon: "/icons/lucide/emotional/feather.svg",
    },
    {
      title: "Behavioural Concerns",
      description: "Patterns of behaviour that are affecting daily life or relationships.",
      icon: "/icons/lucide/emotional/repeat.svg",
    },
    {
      title: "Not Sure Where to Start?",
      description: "Answer a few booking questions — the appointment team will guide you.",
      icon: "/icons/lucide/emotional/compass.svg",
      action: "booking",
    },
  ],
  womens: [
    {
      title: "Pregnancy-Related Anxiety",
      description: "Emotional concerns experienced during pregnancy.",
      icon: "/icons/lucide/womens/sprout.svg",
    },
    {
      title: "Postpartum Mental Health",
      description: "Mental health support after childbirth.",
      icon: "/icons/lucide/womens/heart.svg",
    },
    {
      title: "Premenstrual Mood Changes",
      description: "Mood or emotional changes associated with the menstrual cycle.",
      icon: "/icons/lucide/womens/calendar.svg",
    },
    {
      title: "Menopause-Related Emotional Concerns",
      description: "Emotional changes that may occur during menopause.",
      icon: "/icons/lucide/womens/sun.svg",
    },
    {
      title: "Stress and Emotional Well-being",
      description: "Balancing roles, responsibilities and your own well-being.",
      icon: "/icons/lucide/womens/layers.svg",
    },
    {
      title: "Emotional Challenges with PCOS",
      description: "Emotional challenges that may accompany living with PCOS.",
      icon: "/icons/lucide/womens/flower.svg",
    },
    {
      title: "Not Sure Where to Start?",
      description: "Answer a few booking questions — the appointment team will guide you.",
      icon: "/icons/lucide/womens/compass.svg",
      action: "booking",
    },
  ],
};

export const careOptions = [
  {
    id: "mental",
    title: "Mental Health",
    body: "Thoughts, mood, stress, sleep and psychiatric consultation.",
    glyph: "/icons/glyph-mental.svg",
    badgeClass: "bg-mental",
    pendingNote: null,
  },
  {
    id: "womens",
    title: "Women's Health",
    body: "Emotional well-being across life stages.",
    glyph: "/icons/glyph-womens.svg",
    badgeClass: "bg-womens",
    pendingNote: "Shown only after provider approval",
  },
  {
    id: "sexual",
    title: "Sexual Health",
    body: "Intimacy, relationships and sexual well-being.",
    glyph: "/icons/glyph-sexual.svg",
    badgeClass: "bg-sexual",
    pendingNote: "Shown only after provider approval",
  },
  {
    id: "notsure",
    title: "Not Sure Yet",
    body: "We'll help you find a place to start.",
    glyph: "/icons/glyph-notsure.svg",
    badgeClass: "bg-cream",
    pendingNote: null,
  },
] as const;

export const steps = [
  {
    step: "Step 01",
    title: "Tell Us What You Need",
    body: "Answer a few simple booking questions.",
    illustration: "/illustrations/step1.svg",
  },
  {
    step: "Step 02",
    title: "Choose Your Consultation",
    body: "Select your preferred consultation date and method.",
    illustration: "/illustrations/step2.svg",
  },
  {
    step: "Step 03",
    title: "Connect With Your Psychiatrist",
    body: "Our appointment team will confirm the details so you can speak with Dr. Abhinav Dhami.",
    illustration: "/illustrations/step3.svg",
  },
];

export const doctorBio = {
  name: "Dr. Abhinav Dhami",
  degrees: "MD Psychiatry",
  fullTitle: "Dr. Abhinav Dhami | MD Psychiatry",
  role: "Psychiatrist",
  hospital: "Ashok Hospital, Garhshankar",
  experience: "10 Years of Clinical Experience",
  formerRole: "Ex-Assistant Professor",
  photo: "/images/dr-abhinav-dhami.jpg",
  summary:
    "Dr. Abhinav Dhami is a psychiatrist with 10 years of clinical experience in mental health and psychiatry. Having previously served as an Assistant Professor, he brings clinical experience and a commitment to evidence-based psychiatric care.",
  paragraphs: [
    "Dr. Abhinav Dhami is a psychiatrist with 10 years of clinical experience in mental health and psychiatry. Having previously served as an Assistant Professor, he brings clinical experience and a commitment to evidence-based psychiatric care.",
    "His approach combines evidence-based treatment, compassionate care and a deeper understanding of the complexities of the human mind. Beyond the treatment of psychiatric disorders, he is also interested in cognitive optimization, emotional resilience and enhancing overall psychological performance.",
    "Dr. Dhami believes in helping individuals not only overcome mental health challenges, but also develop greater clarity, emotional balance, resilience and the mental capacity to navigate life more effectively. His approach emphasizes personalized care, scientific evidence and a judgement-free environment where patients feel heard and understood.",
  ],
};

export const credentials = [
  { label: "Medical qualifications", icon: "/icons/icon-award.svg", value: "MD (Psychiatry), MBBS" },
  { label: "Clinical experience", icon: "/icons/icon-clock.svg", value: "10 Years of Clinical Practice (Ex-Assistant Professor)" },
  { label: "Medical registration no.", icon: "/icons/icon-id-card.svg", value: "Registered Medical Practitioner" },
  { label: "Clinical focus areas", icon: "/icons/icon-stethoscope-20.svg", value: "General Psychiatry, Cognitive Optimization & Resilience" },
  { label: "Languages spoken", icon: "/icons/icon-globe.svg", value: "English, Hindi, Punjabi" },
  { label: "Consultation availability", icon: "/icons/icon-calendar-brand.svg", value: "Mon – Sat (By Appointment)" },
];

export const awarenessStatements = [
  { icon: "/icons/icon-heart-womens.svg", text: "Mental health deserves attention." },
  { icon: "/icons/icon-shield-check.svg", text: "Personal concerns deserve respect." },
  { icon: "/icons/icon-sprout-womens.svg", text: "Every health journey is different." },
];

export const wellnessExercises = [
  {
    id: "breathing" as const,
    title: "Gentle Breathing",
    duration: "2–3 min",
    body: "Practise slow and comfortable breathing.",
    illustration: "/illustrations/wellness-breathing.svg",
    bgClass: "bg-mental",
  },
  {
    id: "grounding" as const,
    title: "Five-Senses Grounding",
    duration: "3–5 min",
    body: "Reconnect with the present moment through your senses.",
    illustration: "/illustrations/wellness-grounding.svg",
    bgClass: "bg-sexual",
  },
  {
    id: "muscle" as const,
    title: "Muscle Relaxation",
    duration: "5–10 min",
    body: "Notice and gently release comfortable areas of physical tension.",
    illustration: "/illustrations/wellness-muscle.svg",
    bgClass: "bg-womens",
  },
  {
    id: "thought" as const,
    title: "Thought Reflection",
    duration: "5 min",
    body: "Take a moment to reflect on thoughts and emotions.",
    illustration: "/illustrations/wellness-thought.svg",
    bgClass: "bg-indigo-subtle",
  },
];

export type FaqTab = "general" | CategoryId;

// FAQ tabs and content — verbatim from Figma (landing "11 Category FAQ" + campaign-page FAQ lists).
// The internal id "sexual" is the Emotional Well-being category slot.
export const faqTabs: { id: FaqTab; label: string; glyph: string | null }[] = [
  { id: "general", label: "General", glyph: null },
  { id: "mental", label: "Mental Health", glyph: "/icons/tab-glyph-mental.svg" },
  { id: "sexual", label: "Emotional Well-being", glyph: "/icons/tab-glyph-emotional.svg" },
  { id: "womens", label: "Women's Mental Health", glyph: "/icons/tab-glyph-womens.svg" },
];

const confirmedAnswer = "No. The appointment team will confirm availability and consultation details.";
const wellnessFaq: FaqItem = {
  question: "Optional: try an everyday wellness exercise",
  answer:
    "Four short exercises — breathing, grounding, muscle relaxation and thought reflection. General wellness only; not treatment.",
};

export const faqs: Record<FaqTab, FaqItem[]> = {
  general: [
    {
      question: "How can I book an appointment?",
      answer: "You can request an appointment through the website or contact the appointment team at +91 99968 42994.",
    },
    {
      question: "Where is Ashok Hospital located?",
      answer: "Ashok Hospital is located near Civil Hospital, Garhshankar, Punjab 144527.",
    },
    { question: "Is an appointment request immediately confirmed?", answer: confirmedAnswer },
    {
      question: "Can I discuss my concerns privately?",
      answer:
        "Medical confidentiality generally applies, subject to applicable legal and safety-related exceptions. You can discuss confidentiality with your healthcare professional.",
    },
  ],
  mental: [
    {
      question: "When should someone consider psychiatric consultation?",
      answer:
        "Professional guidance may be helpful when changes in mood, thoughts, behaviour or sleep persist, cause distress or affect everyday life.",
    },
    {
      question: "What is the difference between a psychiatrist and a psychologist?",
      answer:
        "A psychiatrist is a medical doctor specializing in mental health and can prescribe medication. Psychologists provide psychological assessment and therapies according to their professional qualifications.",
    },
    {
      question: "Does psychiatric consultation always involve medication?",
      answer: "No. Recommendations depend on individual clinical assessment and needs.",
    },
    { question: "Is an appointment request immediately confirmed?", answer: confirmedAnswer },
    wellnessFaq,
  ],
  sexual: [
    {
      question: "Do I need a diagnosis to ask for help with stress or anger?",
      answer:
        "No. You can request a consultation to talk about what you are experiencing. The doctor will discuss appropriate options with you.",
    },
    {
      question: "Can sleep difficulties be related to emotional health?",
      answer:
        "Sleep can be affected by stress, mood and many other factors. A consultation can help you understand possible causes and next steps.",
    },
    {
      question: "How are concerns about substance use discussed?",
      answer:
        "Respectfully and without judgement. Medical confidentiality generally applies, subject to legal and safety-related exceptions.",
    },
    { question: "Is an appointment request immediately confirmed?", answer: confirmedAnswer },
    wellnessFaq,
  ],
  womens: [
    {
      question: "Can hormonal changes affect emotional well-being?",
      answer: "Hormonal changes may influence mood and emotional experiences, although individual circumstances vary.",
    },
    {
      question: "Can psychiatric care support mental health during or after pregnancy?",
      answer:
        "Appropriately qualified psychiatric professionals can assess mental health concerns during pregnancy and after childbirth, with coordination of medical care where necessary.",
    },
    {
      question: "Can I get support for emotional concerns associated with PCOS?",
      answer:
        "Mental health professionals may help address emotional challenges associated with PCOS. Medical management of PCOS requires an appropriate healthcare provider.",
    },
    { question: "Is an appointment request immediately confirmed?", answer: confirmedAnswer },
    wellnessFaq,
  ],
};

export const navLinks = [
  { label: "About Doctor", href: "/#about-doctor" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "FAQs", href: "/#faqs" },
];

/** "Our Care" menu items (header dropdown + mobile menu). Mirrors the care cards. */
export const careMenu = [
  { id: "mental", label: "Mental Health", glyph: "/icons/glyph-mental.svg" },
  { id: "sexual", label: "Emotional & Behavioural Health", glyph: "/icons/glyph-emotional.svg" },
  { id: "womens", label: "Women's Mental Health", glyph: "/icons/glyph-womens.svg" },
] as const;
