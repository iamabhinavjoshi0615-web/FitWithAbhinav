export interface DisclaimerSection {
  heading: string;
  body: string;
  items?: readonly string[];
}

export const DISCLAIMER_TITLE = "Health, Diet & Fitness Disclaimer";

export const DISCLAIMER_INTRO =
  "The diet plans, exercise, yoga, fitness tips, health information and personal guidance on this website are provided only for general health awareness and fitness improvement.";

export const DISCLAIMER_SECTIONS: readonly DisclaimerSection[] = [
  {
    heading: "1. Not medical advice",
    body: "The information on this website is not a substitute for advice, diagnosis or treatment from a qualified doctor, registered dietitian or medical expert.",
  },
  {
    heading: "2. Consult your doctor",
    body: "Consult your doctor before starting any new diet plan or exercise programme. Take special care if you have:",
    items: [
      "Diabetes",
      "Heart disease or a pacemaker",
      "High or low blood pressure",
      "Asthma or breathing problems",
      "Bone or joint problems",
      "Pregnancy",
      "Any surgery or long-term illness",
    ],
  },
  {
    heading: "3. About diet plans",
    body: "Every person's age, weight, physical ability, health and lifestyle are different, so results from diet plans can also differ. No diet plan guarantees a specific weight loss, cure of any disease or any particular health outcome.",
  },
  {
    heading: "4. Exercise precautions",
    body: "Do all exercises according to your physical ability and with proper care. If you feel chest pain, dizziness, difficulty breathing or extreme weakness while exercising, stop immediately and seek medical help.",
  },
  {
    heading: "5. Personal responsibility",
    body: "You use the information, diet plans and exercise instructions on this website at your own judgement and responsibility.",
  },
  {
    heading: "6. Medicines and treatment",
    body: "Do not stop your medicines or change their dose based on information from this website. Consult your doctor.",
  },
  {
    heading: "7. Emergencies",
    body: "For any serious health problem or medical emergency, contact the nearest hospital or emergency medical service immediately.",
  },
];

export const DISCLAIMER_IMPORTANT_NOTE = {
  heading: "Important note",
  body: "The main aim of this website is to promote a healthy lifestyle, balanced diet, regular exercise and health awareness. It does not claim to treat or completely cure any disease.",
} as const;

export const DISCLAIMER_CLOSING = "Stay healthy, stay safe, exercise regularly.";

export const DISCLAIMER_CHECKBOX_LABEL =
  "I have read and understood this disclaimer";

export const DISCLAIMER_AGREE_LABEL = "Agree and continue to WhatsApp";

export const DISCLAIMER_CANCEL_LABEL = "Cancel";
