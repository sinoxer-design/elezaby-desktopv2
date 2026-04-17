import type { CategoryInfo } from "@/types"

export const categories: CategoryInfo[] = [
  {
    slug: "baby-care",
    name: "Baby Care",
    icon: "Baby",
    description: "Diapers, formula, feeding & more",
    subcategories: [
      { slug: "diapers", name: "Diapers & Wipes" },
      { slug: "formula", name: "Formula & Milk" },
      { slug: "feeding", name: "Bottles & Feeding" },
      { slug: "baby-bath", name: "Bath & Skincare" },
      { slug: "baby-health", name: "Baby Health" },
    ],
  },
  {
    slug: "personal-care",
    name: "Personal Care",
    icon: "User",
    description: "Bath, oral, hair, grooming",
    subcategories: [
      { slug: "bath-body", name: "Bath & Body" },
      { slug: "oral-care", name: "Oral Care" },
      { slug: "deodorants", name: "Deodorants" },
      { slug: "shaving", name: "Shaving & Grooming" },
      { slug: "feminine-care", name: "Feminine Care" },
    ],
  },
  {
    slug: "skincare",
    name: "Skincare",
    icon: "Sparkles",
    description: "Dermatologist picks",
    subcategories: [
      { slug: "cleansers", name: "Cleansers" },
      { slug: "moisturizers", name: "Moisturizers" },
      { slug: "sunscreen", name: "Sunscreen" },
      { slug: "serums", name: "Serums & Treatments" },
      { slug: "acne", name: "Acne Care" },
    ],
  },
  {
    slug: "vitamins",
    name: "Vitamins & Supplements",
    icon: "Pill",
    description: "Immunity, wellness, omega",
    subcategories: [
      { slug: "multivitamins", name: "Multivitamins" },
      { slug: "immunity", name: "Immunity" },
      { slug: "omega", name: "Omega & Fish Oil" },
      { slug: "minerals", name: "Minerals" },
      { slug: "probiotics", name: "Probiotics" },
    ],
  },
  {
    slug: "medical-devices",
    name: "Medical Devices",
    icon: "Stethoscope",
    description: "Monitors, thermometers",
    subcategories: [
      { slug: "blood-pressure", name: "Blood Pressure" },
      { slug: "thermometers", name: "Thermometers" },
      { slug: "glucose", name: "Glucose Monitors" },
      { slug: "nebulizers", name: "Nebulizers" },
      { slug: "masks", name: "Masks & Protection" },
    ],
  },
  {
    slug: "eye-care",
    name: "Eye Care",
    icon: "Eye",
    description: "Contact lenses, eye drops",
    subcategories: [
      { slug: "contact-lenses", name: "Contact Lenses" },
      { slug: "eye-drops", name: "Eye Drops" },
      { slug: "lens-solutions", name: "Lens Solutions" },
      { slug: "reading-glasses", name: "Reading Glasses" },
    ],
  },
  {
    slug: "hair-care",
    name: "Hair Care",
    icon: "Scissors",
    description: "Shampoo, conditioner, treatments",
    subcategories: [
      { slug: "shampoo", name: "Shampoo" },
      { slug: "conditioner", name: "Conditioner" },
      { slug: "hair-treatments", name: "Treatments & Masks" },
      { slug: "styling", name: "Styling" },
      { slug: "hair-loss", name: "Hair Loss" },
    ],
  },
  {
    slug: "sexual-wellness",
    name: "Sexual Wellness",
    icon: "Heart",
    description: "Intimate health",
    subcategories: [
      { slug: "condoms", name: "Condoms" },
      { slug: "lubricants", name: "Lubricants" },
      { slug: "fertility", name: "Fertility" },
      { slug: "intimate-care", name: "Intimate Care" },
    ],
  },
  {
    slug: "mom-maternity",
    name: "Mom & Maternity",
    icon: "Baby",
    description: "Prenatal, postnatal care",
    subcategories: [
      { slug: "prenatal", name: "Prenatal Vitamins" },
      { slug: "postnatal", name: "Postnatal Care" },
      { slug: "breastfeeding", name: "Breastfeeding" },
      { slug: "nursing-pads", name: "Nursing Pads" },
      { slug: "stretch-marks", name: "Stretch Mark Care" },
    ],
  },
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

// Homepage-only slice — skincare-first houses shown in the brand rail.
// The full roster still appears on /brands.
export const skincareBrands = brands.filter((b) =>
  ["bioderma", "cerave", "la-roche-posay", "the-ordinary", "avene", "vichy"].includes(
    b.slug
  )
)
