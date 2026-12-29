export interface Plan {
  id: string;
  code: string;
  name: string;
  price: string;
  billing: string;
  summary: string;
  badge?: string;
  recommended?: boolean;
  features: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export interface ServiceGroup {
  id: "plans" | "posing" | "monthly";
  title: string;
  subtitle: string;
  items: ServiceItem[];
}

export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
  badge?: string;
  highlight?: boolean;
  ctaLabel: string;
  whatsappMessage: string;
}

export interface ComparisonRow {
  feature: string;
  singlePlan: string;
  dietWorkout: string;
  posing: string;
  complete: string;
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
  title: string;
  layout: "slider" | "side-by-side" | "flip";
  beforeImage: string;
  afterImage: string;
  afterTransform?: {
    scale: number;
    origin: string;
  };
}

export interface LearnArticle {
  number: string;
  title: string;
  body: string;
  sourceUrl: string;
  sourceLabel: string;
}

export const SITE = {
  name: "FitWithAbhinav",
  coachName: "Abhinav Joshi",
  role: "Fitness and posing coach",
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
  { href: "/learn", label: "Learn" },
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

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "plans",
    title: "Plans",
    subtitle: "30-day customised plans written around your goal and routine.",
    items: [
      {
        id: "diet-plan",
        name: "Diet Plan",
        price: "₹599",
        duration: "30 days",
        description: "Diet by goal and veg/non-veg/egg preference.",
        ctaLabel: "Choose Diet Plan",
        whatsappMessage:
          "Hi Abhinav, I want the Diet Plan (₹599 for 30 days). Please send the next steps.",
      },
      {
        id: "workout-plan",
        name: "Workout Plan",
        price: "₹599",
        duration: "30 days",
        description: "Gym or home workout plan by goal and level.",
        ctaLabel: "Choose Workout Plan",
        whatsappMessage:
          "Hi Abhinav, I want the Workout Plan (₹599 for 30 days). Please send the next steps.",
      },
      {
        id: "diet-workout",
        name: "Diet + Workout",
        price: "₹999",
        duration: "30 days",
        description:
          "Combined customised diet and gym or home workout plan to follow for 30 days.",
        ctaLabel: "Choose Diet + Workout",
        whatsappMessage:
          "Hi Abhinav, I want the Diet + Workout plan (₹999 for 30 days). Please send the next steps.",
      },
      {
        id: "diet-workout-posing",
        name: "Diet + Workout + Posing",
        price: "₹2,199",
        duration: "30 days",
        badge: "Complete package",
        highlight: true,
        description:
          "30-day diet and workout plans plus 4 live 45-minute video posing sessions with feedback on each pose and transitions.",
        ctaLabel: "Get complete package",
        whatsappMessage:
          "Hi Abhinav, I want the Diet + Workout + Posing complete package (₹2,199 for 30 days). Please send the next steps.",
      },
    ],
  },
  {
    id: "posing",
    title: "Posing",
    subtitle: "Live video feedback on each pose and your transitions.",
    items: [
      {
        id: "posing-coaching",
        name: "Posing Coaching",
        price: "₹1,499",
        duration: "30 days",
        description:
          "4 live 45-minute video sessions with feedback on each pose and transitions.",
        ctaLabel: "Book Posing Coaching",
        whatsappMessage:
          "Hi Abhinav, I want Posing Coaching (₹1,499 for 30 days — 4 live 45-minute video sessions). Please send the next steps.",
      },
      {
        id: "single-posing-session",
        name: "Single posing session",
        price: "₹499",
        duration: "1 session",
        description:
          "One live 45-minute video session with feedback on poses and transitions.",
        ctaLabel: "Book single session",
        whatsappMessage:
          "Hi Abhinav, I want to book a Single posing session (₹499). Please share available slots.",
      },
    ],
  },
  {
    id: "monthly",
    title: "Monthly guidance",
    subtitle: "Ongoing support and accountability for 30 days.",
    items: [
      {
        id: "monthly-guidance",
        name: "Monthly Personal Guidance",
        price: "₹1,799",
        duration: "30 days",
        highlight: true,
        description:
          "Customised diet and workout, weekly check-ins, regular adjustments, and daily WhatsApp support. Posing not included.",
        ctaLabel: "Start monthly guidance",
        whatsappMessage:
          "Hi Abhinav, I want to start Monthly Personal Guidance (₹1,799 for 30 days). Please send the next steps.",
      },
    ],
  },
];

export const HOME_PLAN_PREVIEW = [
  {
    name: "Diet Plan",
    price: "₹599",
    note: "30 days · Veg / non-veg / egg",
  },
  {
    name: "Workout Plan",
    price: "₹599",
    note: "30 days · Gym or home",
  },
  {
    name: "Diet + Workout",
    price: "₹999",
    note: "30 days · Combined plan",
  },
  {
    name: "Posing Coaching",
    price: "₹1,499",
    note: "30 days · 4 live 45-min sessions",
  },
  {
    name: "Diet + Workout + Posing",
    price: "₹2,199",
    note: "30 days · Complete package",
    badge: "Complete package",
  },
  {
    name: "Monthly Personal Guidance",
    price: "₹1,799",
    note: "30 days · Check-ins & WhatsApp (no posing)",
  },
] as const;

export const PLANS: Plan[] = [
  {
    id: "30-day-plan",
    code: "PLAN 01",
    name: "Diet + Workout",
    price: "₹999",
    billing: "30 days",
    summary:
      "For disciplined people who want a clear roadmap and prefer to follow it on their own.",
    features: [
      "Workout plan by goal, level and home/gym access",
      "Diet plan by goal and veg/non-veg/egg preference",
      "Follow it on your own for 30 days",
    ],
    ctaLabel: "Choose Diet + Workout",
    whatsappMessage:
      "Hi Abhinav, I want the Diet + Workout plan (₹999 for 30 days). Please send the next steps.",
  },
  {
    id: "monthly-guidance",
    code: "PLAN 02",
    name: "Monthly Personal Guidance",
    price: "₹1,799",
    billing: "30 days",
    summary:
      "For people who want ongoing feedback, plan updates, and direct accountability. Posing not included.",
    recommended: true,
    features: [
      "Customised diet and workout",
      "Weekly check-ins",
      "Regular adjustments based on progress",
      "Daily WhatsApp support",
    ],
    ctaLabel: "Start monthly guidance",
    whatsappMessage:
      "Hi Abhinav, I want to start Monthly Personal Guidance (₹1,799 for 30 days). Please send the next steps.",
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Diet plan (veg / non-veg / egg)",
    singlePlan: "Diet Plan",
    dietWorkout: "Included",
    posing: "—",
    complete: "Included",
    monthly: "Included",
  },
  {
    feature: "Workout plan (gym or home)",
    singlePlan: "Workout Plan",
    dietWorkout: "Included",
    posing: "—",
    complete: "Included",
    monthly: "Included",
  },
  {
    feature: "Live 45-min posing video sessions",
    singlePlan: "—",
    dietWorkout: "—",
    posing: "4 sessions",
    complete: "4 sessions",
    monthly: "Not included",
  },
  {
    feature: "Feedback on poses & transitions",
    singlePlan: "—",
    dietWorkout: "—",
    posing: "Included",
    complete: "Included",
    monthly: "Not included",
  },
  {
    feature: "Weekly check-ins",
    singlePlan: "—",
    dietWorkout: "—",
    posing: "—",
    complete: "—",
    monthly: "Included",
  },
  {
    feature: "Regular plan adjustments",
    singlePlan: "—",
    dietWorkout: "—",
    posing: "—",
    complete: "—",
    monthly: "Included",
  },
  {
    feature: "Daily WhatsApp support",
    singlePlan: "—",
    dietWorkout: "—",
    posing: "—",
    complete: "—",
    monthly: "Included",
  },
  {
    feature: "Duration",
    singlePlan: "30 days",
    dietWorkout: "30 days",
    posing: "30 days",
    complete: "30 days",
    monthly: "30 days",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What happens when I click a plan button?",
    answer:
      "WhatsApp opens with a pre-filled message naming the plan or posing option you picked. Abhinav replies with questions about your goal, routine, food preference, equipment, and any health history.",
  },
  {
    question: "How does posing coaching work?",
    answer:
      "Posing Coaching (₹1,499 for 30 days) includes 4 live 45-minute video sessions with direct feedback on each pose and your transitions. You can also book a Single posing session for ₹499 or choose the Diet + Workout + Posing complete package for ₹2,199.",
  },
  {
    question: "Is posing included in Monthly Personal Guidance?",
    answer:
      "No. Monthly Personal Guidance (₹1,799 for 30 days) includes diet, workout, weekly check-ins, regular adjustments, and daily WhatsApp support. Posing coaching can be booked separately.",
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
      "Pick a 30-day diet, workout, or posing option, the complete package (₹2,199), or Monthly Personal Guidance (₹1,799) and message Abhinav on WhatsApp.",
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
    id: "client-01",
    title: "3-month transformation",
    layout: "flip",
    beforeImage: "/images/transformations/client1-before-v2.jpg",
    afterImage: "/images/transformations/client1-after-v2.jpg",
  },
  {
    id: "client-02",
    title: "Gained 5 kg lean muscle mass",
    layout: "side-by-side",
    beforeImage: "/images/transformations/client2-before-v2.jpg",
    afterImage: "/images/transformations/client2-after-v2.jpg",
  },
];

export const LEARN_ARTICLES: LearnArticle[] = [
  {
    number: "01",
    title: "Muscle growth: How much protein?",
    body: "A large 2018 review found that for people doing strength training, muscle gains from extra protein levelled off at around 1.6 g per kg of body weight a day on average. Some people may benefit from a little more. If you have kidney disease or another health condition, ask your doctor first.",
    sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5867436/",
    sourceLabel: "pmc.ncbi.nlm.nih.gov",
  },
  {
    number: "02",
    title: "Training: More sets, up to a point",
    body: "Research shows that doing more weekly sets for a muscle tends to build more of it. Start with an amount you can recover from and increase gradually. More is not useful if your form or recovery suffers.",
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/27433992/",
    sourceLabel: "pubmed.ncbi.nlm.nih.gov",
  },
  {
    number: "03",
    title: "Fat loss: Slow is better",
    body: "Losing about 0.5 to 1 kg a week is a steady pace. People who lose weight gradually are more likely to keep it off than those who lose it quickly.",
    sourceUrl: "https://www.cdc.gov/healthy-weight-growth/losing-weight",
    sourceLabel: "cdc.gov",
  },
  {
    number: "04",
    title: "Health: The weekly minimum",
    body: "The World Health Organization advises adults to get 150 to 300 minutes of moderate activity a week, and to train all major muscle groups on 2 or more days.",
    sourceUrl:
      "https://www.who.int/europe/news-room/fact-sheets/item/physical-activity",
    sourceLabel: "who.int",
  },
  {
    number: "05",
    title: "Posing: The four quarter turns",
    body: "In IFBB Men's Physique, athletes are judged through quarter turns: right, back, right again and front. Practise the transitions as much as the poses. Rules differ between federations, so check yours.",
    sourceUrl:
      "https://ifbb.com/wp-content/uploads/2025/04/Mens-Physique-2024.pdf",
    sourceLabel: "ifbb.com",
  },
];

export const LEARN_NOTE = "General information, not medical advice.";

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
