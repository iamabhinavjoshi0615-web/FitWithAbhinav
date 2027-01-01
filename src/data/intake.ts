export type PlanCategory = "diet" | "workout" | "posing" | "full";

export type QuestionId =
  | "name"
  | "age"
  | "heightWeight"
  | "goal"
  | "focusAreas"
  | "trainingPlace"
  | "trainingExperience"
  | "trainingDays"
  | "food"
  | "health"
  | "competitionCategory"
  | "showDate"
  | "posingExperience"
  | "notes";

export interface IntakeAnswers {
  name: string;
  age: string;
  height: string;
  weight: string;
  goal: string;
  focusAreas: string[];
  trainingPlace: string;
  trainingExperience: string;
  trainingDays: string;
  dietType: string;
  foodAllergies: string;
  healthFlags: string[];
  healthNotes: string;
  competitionCategory: string;
  competitionCategoryOther: string;
  showDate: string;
  showDateNote: string;
  posingExperience: string;
  notes: string;
}

export const INITIAL_INTAKE_ANSWERS: IntakeAnswers = {
  name: "",
  age: "",
  height: "",
  weight: "",
  goal: "",
  focusAreas: [],
  trainingPlace: "",
  trainingExperience: "",
  trainingDays: "",
  dietType: "",
  foodAllergies: "",
  healthFlags: [],
  healthNotes: "",
  competitionCategory: "",
  competitionCategoryOther: "",
  showDate: "",
  showDateNote: "",
  posingExperience: "",
  notes: "",
};

export const PERMISSION_TEXT =
  "Can I ask you a few questions? It takes about 2 minutes and helps me understand you before we talk. Your answers are not stored on this website. They are only added to your WhatsApp message, which you can read before sending.";

export const UNDER_18_NOTICE =
  "Since you are under 18, a parent or guardian needs to join the chat before we start. I am skipping the weight and health questions for now.";

export const GOAL_OPTIONS = [
  "Lose fat",
  "Gain weight",
  "Build muscle",
  "Get fitter",
  "Prepare for a show",
] as const;

export const FOCUS_AREA_OPTIONS = [
  "Chest",
  "Back",
  "Shoulders",
  "Arms",
  "Legs",
  "Core",
  "Whole body",
] as const;

export const TRAINING_PLACE_OPTIONS = ["Gym", "Home", "Both"] as const;

export const TRAINING_EXPERIENCE_OPTIONS = [
  "Just starting",
  "Under 1 year",
  "1 to 3 years",
  "3+ years",
] as const;

export const TRAINING_DAYS_OPTIONS = ["2", "3", "4", "5", "6"] as const;

export const DIET_OPTIONS = ["Veg", "Egg", "Non-veg", "Vegan"] as const;

export const HEALTH_OPTIONS = [
  "Injury",
  "Diabetes",
  "BP",
  "Heart",
  "Asthma",
  "Surgery",
  "Pregnancy",
  "None",
] as const;

export const COMPETITION_CATEGORY_OPTIONS = [
  "Men's Physique",
  "Classic Physique",
  "Bodybuilding",
  "Bikini / Wellness",
  "Not decided yet",
] as const;

export const POSING_EXPERIENCE_OPTIONS = [
  "First time",
  "Practised a bit",
  "Competed before",
  "Preparing to compete",
] as const;

export interface QuestionMeta {
  id: QuestionId;
  prompt: string;
  helper?: string;
  optional?: boolean;
}

export const QUESTION_META: Record<QuestionId, QuestionMeta> = {
  name: {
    id: "name",
    prompt: "What should I call you?",
    helper: "Your first name is fine.",
  },
  age: {
    id: "age",
    prompt: "How old are you?",
    helper: "In years.",
  },
  heightWeight: {
    id: "heightWeight",
    prompt: "Height and current weight?",
    helper: "Optional. Skip if you prefer to share later.",
    optional: true,
  },
  goal: {
    id: "goal",
    prompt: "What are you working towards?",
    helper: "Pick the main one.",
  },
  focusAreas: {
    id: "focusAreas",
    prompt: "Any area you want to focus on?",
    helper: "Choose any that apply.",
    optional: true,
  },
  trainingPlace: {
    id: "trainingPlace",
    prompt: "Where will you train?",
  },
  trainingExperience: {
    id: "trainingExperience",
    prompt: "How long have you been training?",
  },
  trainingDays: {
    id: "trainingDays",
    prompt: "How many days a week can you train?",
  },
  food: {
    id: "food",
    prompt: "What do you eat?",
    helper: "Choose your usual preference and add any allergies below.",
  },
  health: {
    id: "health",
    prompt: "Anything I should know about your health?",
    helper: "Select all that apply, or choose None.",
    optional: true,
  },
  competitionCategory: {
    id: "competitionCategory",
    prompt: "Which competition category?",
    helper: "Pick one below or write it in your own words.",
    optional: true,
  },
  showDate: {
    id: "showDate",
    prompt: "When is your show date?",
    helper: "Optional. Leave blank if you have not decided yet.",
    optional: true,
  },
  posingExperience: {
    id: "posingExperience",
    prompt: "How much posing experience do you have?",
  },
  notes: {
    id: "notes",
    prompt: "Anything else you want to tell me?",
    helper: "Optional. Schedule, equipment, favourite meals, or questions.",
    optional: true,
  },
};

export function parseAge(ageInput: string): number | null {
  const trimmed = ageInput.trim();
  if (!trimmed) return null;
  if (!/^\d+$/.test(trimmed)) return null;
  const parsed = Number.parseInt(trimmed, 10);
  if (Number.isNaN(parsed)) return null;
  return parsed;
}

export function isMinorAge(ageInput: string): boolean {
  const parsed = parseAge(ageInput);
  return parsed !== null && parsed > 0 && parsed < 18;
}

export function getVisibleQuestionIds(
  category: PlanCategory,
  ageInput: string
): QuestionId[] {
  const under18 = isMinorAge(ageInput);

  if (category === "posing") {
    return [
      "name",
      "age",
      "goal",
      "competitionCategory",
      "showDate",
      "posingExperience",
      "notes",
    ];
  }

  if (category === "diet") {
    const ids: QuestionId[] = ["name", "age"];
    if (!under18) ids.push("heightWeight");
    ids.push("goal", "food");
    if (!under18) ids.push("health");
    ids.push("notes");
    return ids;
  }

  if (category === "workout") {
    const ids: QuestionId[] = ["name", "age"];
    if (!under18) ids.push("heightWeight");
    ids.push(
      "goal",
      "focusAreas",
      "trainingPlace",
      "trainingExperience",
      "trainingDays"
    );
    if (!under18) ids.push("health");
    ids.push("notes");
    return ids;
  }

  const ids: QuestionId[] = ["name", "age"];
  if (!under18) ids.push("heightWeight");
  ids.push(
    "goal",
    "focusAreas",
    "trainingPlace",
    "trainingExperience",
    "trainingDays",
    "food"
  );
  if (!under18) ids.push("health");
  ids.push("notes");
  return ids;
}

export function getAnswerDisplayValue(
  id: QuestionId,
  answers: IntakeAnswers
): string {
  switch (id) {
    case "name":
      return answers.name.trim();
    case "age": {
      const trimmed = answers.age.trim();
      if (!trimmed) return "";
      return isMinorAge(trimmed)
        ? `${trimmed} (Under 18 — parent or guardian to join chat)`
        : trimmed;
    }
    case "heightWeight": {
      const parts: string[] = [];
      if (answers.height.trim()) parts.push(`Height: ${answers.height.trim()}`);
      if (answers.weight.trim()) parts.push(`Weight: ${answers.weight.trim()}`);
      return parts.join(", ");
    }
    case "goal":
      return answers.goal;
    case "focusAreas":
      return answers.focusAreas.join(", ");
    case "trainingPlace":
      return answers.trainingPlace;
    case "trainingExperience":
      return answers.trainingExperience;
    case "trainingDays":
      return answers.trainingDays ? `${answers.trainingDays} days / week` : "";
    case "food": {
      const allergy = answers.foodAllergies.trim();
      if (answers.dietType && allergy) {
        return `${answers.dietType} (Allergies: ${allergy})`;
      }
      if (answers.dietType) return answers.dietType;
      if (allergy) return `Allergies: ${allergy}`;
      return "";
    }
    case "health": {
      const flags = answers.healthFlags.join(", ");
      const details = answers.healthNotes.trim();
      if (flags && details) return `${flags} — ${details}`;
      if (flags) return flags;
      if (details) return details;
      return "";
    }
    case "competitionCategory": {
      const custom = answers.competitionCategoryOther.trim();
      if (custom) return custom;
      return answers.competitionCategory;
    }
    case "showDate": {
      const parts: string[] = [];
      if (answers.showDate.trim()) parts.push(answers.showDate.trim());
      if (answers.showDateNote.trim()) parts.push(answers.showDateNote.trim());
      return parts.join(" — ");
    }
    case "posingExperience":
      return answers.posingExperience;
    case "notes":
      return answers.notes.trim();
  }
}

export function getReviewLabel(id: QuestionId): string {
  switch (id) {
    case "name":
      return "Name";
    case "age":
      return "Age";
    case "heightWeight":
      return "Height / Weight";
    case "goal":
      return "Goal";
    case "focusAreas":
      return "Focus areas";
    case "trainingPlace":
      return "Training place";
    case "trainingExperience":
      return "Training experience";
    case "trainingDays":
      return "Days per week";
    case "food":
      return "Food & allergies";
    case "health":
      return "Health notes";
    case "competitionCategory":
      return "Competition category";
    case "showDate":
      return "Show date";
    case "posingExperience":
      return "Posing experience";
    case "notes":
      return "Anything else";
  }
}

export function extractOpeningLine(href: string, planName?: string): string {
  try {
    const parsed = new URL(href);
    const text = parsed.searchParams.get("text")?.trim();
    if (text) return text;
  } catch {
    // Fallback below if URL parsing fails
  }
  if (planName) {
    return `Hi Abhinav, I want to ask about ${planName}.`;
  }
  return "Hi Abhinav, I want to talk about a coaching plan.";
}

export function formatIntakeWhatsAppMessage(
  openingLine: string,
  category: PlanCategory,
  answers: IntakeAnswers,
  planName?: string
): string {
  const questionIds = getVisibleQuestionIds(category, answers.age);
  const lines: string[] = [openingLine];

  if (planName && !openingLine.toLowerCase().includes(planName.split("·")[0].trim().toLowerCase())) {
    lines.push(`Plan: ${planName}`);
  }

  const answerLines: string[] = [];
  for (const id of questionIds) {
    const value = getAnswerDisplayValue(id, answers);
    if (!value) continue;
    answerLines.push(`${getReviewLabel(id)}: ${value}`);
  }

  if (answerLines.length > 0) {
    lines.push("");
    lines.push(...answerLines);
  }

  return lines.join("\n");
}
