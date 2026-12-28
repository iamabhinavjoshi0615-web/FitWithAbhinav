export interface Plan {
  id: string;
  code: string;
  name: string;
  price: string;
  billing: string;
  summary: string;
  recommended?: boolean;
  features: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export interface ComparisonRow {
  feature: string;
  thirtyDay: string;
  monthly: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface WorkStep {
  number: string;
  title: string;
  description: string;
  note?: string;
}

export interface Transformation {
  id: string;
  slot: string;
  goal: string;
  duration: string;
  beforeImage: string;
  afterImage: string;
  feedback: string;
  isPlaceholder: boolean;
}

export const SITE = {
  name: "FitWithAbhinav",
  coachName: "Abhinav Joshi",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://fitwithabhinav.vercel.app",
  phoneDisplay: "+91 7415917942",
  whatsappBaseUrl: "https://wa.me/917415917942",
  email: "abhinavnit074@gmail.com",
  instagramUrl: "https://www.instagram.com/abhinav_joshi074",
  instagramHandle: "@abhinav_joshi074",
  disclaimer:
    "This is fitness guidance, not medical advice. Consult a doctor before starting if you have a health condition.",
  resultsNote: "Results vary from person to person.",
} as const;

export function getWhatsAppUrl(message?: string): string {
  if (!message) return SITE.whatsappBaseUrl;
  return `${SITE.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "How it works" },
  { href: "/transformations", label: "Transformations" },
] as const;

export const GOALS = [
  {
    number: "01",
    title: "Fat Loss",
    description:
      "Drop body fat at a steady pace with a clear calorie target and everyday Indian meals you already eat at home. No crash dieting, no endless cardio.",
    focus: "Deficit + strength retention",
  },
  {
    number: "02",
    title: "Muscle Gain",
    description:
      "Add lean muscle through structured progression, proper training volume, and protein targets built around veg, egg, or non-veg food options.",
    focus: "Progressive overload + protein",
  },
  {
    number: "03",
    title: "General Fitness",
    description:
      "Build strength, stamina, and daily consistency with workouts that fit a work or college schedule, whether you train at a gym or at home.",
    focus: "Routine + lasting habits",
  },
] as const;

export const PLANS: Plan[] = [
  {
    id: "30-day-plan",
    code: "PLAN 01",
    name: "30-Day Customized Plan",
    price: "₹999",
    billing: "one-time",
    summary: "For disciplined people who want a clear roadmap and prefer to follow it on their own.",
    features: [
      "Workout plan by goal, level and home/gym access",
      "Diet plan by goal and veg/non-veg/egg preference",
      "Follow it on your own for 30 days",
    ],
    ctaLabel: "Get the 30-day plan",
    whatsappMessage:
      "Hi Abhinav, I want the 30-Day Customized Plan (₹999). Please send the next steps.",
  },
  {
    id: "monthly-guidance",
    code: "PLAN 02",
    name: "Monthly Personal Guidance",
    price: "₹1,799",
    billing: "/month",
    summary: "For people who want ongoing feedback, plan updates, and direct accountability.",
    recommended: true,
    features: [
      "Customised diet and workout",
      "Weekly check-ins",
      "Regular adjustments based on progress",
      "Daily WhatsApp support",
    ],
    ctaLabel: "Start monthly guidance",
    whatsappMessage:
      "Hi Abhinav, I want to start Monthly Personal Guidance (₹1,799/month). Please send the next steps.",
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Customised workout plan (home or gym)",
    thirtyDay: "Included",
    monthly: "Included",
  },
  {
    feature: "Indian diet plan (veg / non-veg / egg)",
    thirtyDay: "Included",
    monthly: "Included",
  },
  {
    feature: "Weekly check-ins",
    thirtyDay: "—",
    monthly: "Included",
  },
  {
    feature: "Regular plan adjustments",
    thirtyDay: "—",
    monthly: "Included",
  },
  {
    feature: "Daily WhatsApp support",
    thirtyDay: "—",
    monthly: "Included",
  },
  {
    feature: "Format",
    thirtyDay: "Self-guided",
    monthly: "Ongoing coaching",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What happens when I click a plan button?",
    answer:
      "WhatsApp opens with a pre-filled message naming the plan you picked. Abhinav replies with questions about your goal, routine, body details, food preference, and health history.",
  },
  {
    question: "Do I need a gym membership?",
    answer:
      "No. Workouts are built around what you have — a commercial gym, dumbbells at home, or bodyweight training.",
  },
  {
    question: "Will the diet use normal Indian food?",
    answer:
      "Yes. Plans are written around everyday Indian meals for vegetarian, egg, or non-vegetarian preferences. Supplements are never forced.",
  },
  {
    question: "What if I have a health condition or injury?",
    answer:
      "Mention it before your plan is written. This is fitness guidance, not medical advice, so check with a doctor before starting if you have a medical condition.",
  },
];

export const WORK_STEPS: WorkStep[] = [
  {
    number: "01",
    title: "Choose a plan",
    description:
      "Pick the 30-Day Customized Plan (₹999) or Monthly Personal Guidance (₹1,799/month) and message Abhinav on WhatsApp.",
  },
  {
    number: "02",
    title: "Share details and health history",
    description:
      "Send your goal, current height and weight, training experience, home or gym setup, food preference, schedule, and any health history.",
  },
  {
    number: "03",
    title: "Receive your plan",
    description:
      "Get your customised workout structure and Indian diet plan written for your routine.",
  },
  {
    number: "04",
    title: "Follow it",
    description:
      "Put the plan into action week after week with honest effort and simple tracking.",
  },
  {
    number: "05",
    title: "Check-ins and adjustments",
    note: "Monthly Guidance only",
    description:
      "Review progress every week, adjust calories or training when needed, and use daily WhatsApp support to stay on course.",
  },
];

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: "slot-01",
    slot: "Placeholder 01",
    goal: "Fat Loss — Goal Placeholder",
    duration: "Duration placeholder (to be added)",
    beforeImage: "/images/before-placeholder.svg",
    afterImage: "/images/after-placeholder.svg",
    feedback:
      "Placeholder for verified client feedback. Do not publish invented testimonials.",
    isPlaceholder: true,
  },
  {
    id: "slot-02",
    slot: "Placeholder 02",
    goal: "Muscle Gain — Goal Placeholder",
    duration: "Duration placeholder (to be added)",
    beforeImage: "/images/before-placeholder.svg",
    afterImage: "/images/after-placeholder.svg",
    feedback:
      "Placeholder for verified client feedback. Do not publish invented testimonials.",
    isPlaceholder: true,
  },
  {
    id: "slot-03",
    slot: "Placeholder 03",
    goal: "General Fitness — Goal Placeholder",
    duration: "Duration placeholder (to be added)",
    beforeImage: "/images/before-placeholder.svg",
    afterImage: "/images/after-placeholder.svg",
    feedback:
      "Placeholder for verified client feedback. Do not publish invented testimonials.",
    isPlaceholder: true,
  },
];

export const COACH_PLACEHOLDERS = {
  certifications: [
    "[Placeholder] Add certification title and issuing body",
    "[Placeholder] Add nutrition or coaching credential, if any",
  ],
  experience: [
    "[Placeholder] Add years of coaching experience",
    "[Placeholder] Add relevant coaching background",
  ],
} as const;
