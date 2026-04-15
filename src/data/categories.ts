import type { CategoryInfo } from "@/types"

export const categories: CategoryInfo[] = [
  { slug: "baby-care", name: "Baby Care", icon: "Baby", description: "Diapers, formula, feeding & more" },
  { slug: "personal-care", name: "Personal Care", icon: "User", description: "Bath, oral, hair, grooming" },
  { slug: "skincare", name: "Skincare", icon: "Sparkles", description: "Dermatologist picks" },
  { slug: "vitamins", name: "Vitamins & Supplements", icon: "Pill", description: "Immunity, wellness, omega" },
  { slug: "medical-devices", name: "Medical Devices", icon: "Stethoscope", description: "Monitors, thermometers" },
  { slug: "eye-care", name: "Eye Care", icon: "Eye", description: "Contact lenses, eye drops" },
  { slug: "hair-care", name: "Hair Care", icon: "Scissors", description: "Shampoo, conditioner, treatments" },
  { slug: "sexual-wellness", name: "Sexual Wellness", icon: "Heart", description: "Intimate health" },
  { slug: "mom-maternity", name: "Mom & Maternity", icon: "Baby", description: "Prenatal, postnatal care" },
]

export const symptoms = [
  { slug: "headache", name: "Headache", icon: "Brain" },
  { slug: "cold-flu", name: "Cold & Flu", icon: "Thermometer" },
  { slug: "stomach", name: "Stomach Ache", icon: "Activity" },
  { slug: "allergies", name: "Allergies", icon: "Flower2" },
  { slug: "fever", name: "Fever", icon: "Flame" },
  { slug: "rash", name: "Skin Rash", icon: "AlertCircle" },
  { slug: "muscle-pain", name: "Muscle Pain", icon: "Dumbbell" },
  { slug: "fatigue", name: "Fatigue", icon: "BatteryWarning" },
]

export const brands: Array<{ slug: string; name: string }> = [
  { slug: "bioderma", name: "Bioderma" },
  { slug: "cerave", name: "CeraVe" },
  { slug: "centrum", name: "Centrum" },
  { slug: "la-roche-posay", name: "La Roche-Posay" },
  { slug: "loreal", name: "L'Oreal" },
  { slug: "nivea", name: "Nivea" },
  { slug: "oral-b", name: "Oral-B" },
  { slug: "panadol", name: "Panadol" },
  { slug: "pampers", name: "Pampers" },
  { slug: "the-ordinary", name: "The Ordinary" },
  { slug: "avene", name: "Avene" },
  { slug: "vichy", name: "Vichy" },
]
