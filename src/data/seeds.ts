export type SeedCategory = "indian_spice" | "global_superfood";

export interface Seed {
  id: string;
  name: string;
  category: SeedCategory;
  soakingTimeMin: number;
  soakingTimeMax: number;
  soakingTimeUnit: "minutes" | "hours";
  benefits: string[];
  bestPairings: string[];
  description: string;
}

export const SEEDS: Seed[] = [
  {
    id: "almond",
    name: "Almond",
    category: "global_superfood",
    soakingTimeMin: 8,
    soakingTimeMax: 8,
    soakingTimeUnit: "hours",
    benefits: ["Vitamin E", "Healthy fats", "Skin glow", "Brain health"],
    bestPairings: ["Raisins", "Chia", "Dates"],
    description: "Soaking activates enzymes and reduces phytic acid for better nutrient absorption.",
  },
  {
    id: "chia",
    name: "Chia",
    category: "global_superfood",
    soakingTimeMin: 20,
    soakingTimeMax: 30,
    soakingTimeUnit: "minutes",
    benefits: ["Omega-3", "Fiber", "Energy", "Hydration"],
    bestPairings: ["Flax", "Almond", "Raisins"],
    description: "Short soak creates gel consistency; enhances omega-3 bioavailability.",
  },
  {
    id: "fenugreek",
    name: "Fenugreek",
    category: "indian_spice",
    soakingTimeMin: 6,
    soakingTimeMax: 8,
    soakingTimeUnit: "hours",
    benefits: ["Gut health", "Blood sugar", "Hair growth", "Digestion"],
    bestPairings: ["Cumin", "Fennel", "Coriander"],
    description: "Longer soaking reduces bitterness and activates digestive enzymes.",
  },
  {
    id: "cumin",
    name: "Cumin",
    category: "indian_spice",
    soakingTimeMin: 4,
    soakingTimeMax: 6,
    soakingTimeUnit: "hours",
    benefits: ["Digestion", "Immunity", "Iron", "Gut health"],
    bestPairings: ["Fenugreek", "Fennel", "Coriander"],
    description: "Soaking softens seeds and enhances antioxidant release.",
  },
  {
    id: "coriander",
    name: "Coriander",
    category: "indian_spice",
    soakingTimeMin: 4,
    soakingTimeMax: 6,
    soakingTimeUnit: "hours",
    benefits: ["Digestion", "Skin", "Detox", "Antioxidants"],
    bestPairings: ["Cumin", "Fennel", "Fenugreek"],
    description: "Releases essential oils and improves digestibility.",
  },
  {
    id: "fennel",
    name: "Fennel",
    category: "indian_spice",
    soakingTimeMin: 4,
    soakingTimeMax: 6,
    soakingTimeUnit: "hours",
    benefits: ["Gut health", "Bloating relief", "Fresh breath", "Cooling"],
    bestPairings: ["Fenugreek", "Cumin", "Ajwain"],
    description: "Soaking enhances cooling properties and aids digestion.",
  },
  {
    id: "ajwain",
    name: "Ajwain",
    category: "indian_spice",
    soakingTimeMin: 2,
    soakingTimeMax: 4,
    soakingTimeUnit: "hours",
    benefits: ["Digestion", "Acidity relief", "Respiratory", "Gut health"],
    bestPairings: ["Fennel", "Cumin", "Fenugreek"],
    description: "Shorter soak preserves thymol; good for digestive support.",
  },
  {
    id: "flax",
    name: "Flax seeds",
    category: "global_superfood",
    soakingTimeMin: 2,
    soakingTimeMax: 4,
    soakingTimeUnit: "hours",
    benefits: ["Omega-3", "Fiber", "Heart health", "Skin"],
    bestPairings: ["Chia", "Almond", "Pumpkin"],
    description: "Soaking releases mucilage and improves omega-3 absorption.",
  },
  {
    id: "pumpkin",
    name: "Pumpkin seeds",
    category: "global_superfood",
    soakingTimeMin: 6,
    soakingTimeMax: 8,
    soakingTimeUnit: "hours",
    benefits: ["Zinc", "Magnesium", "Immunity", "Sleep"],
    bestPairings: ["Sunflower", "Almond", "Flax"],
    description: "Longer soak reduces phytic acid for better mineral uptake.",
  },
  {
    id: "aliv",
    name: "Aliv seeds",
    category: "global_superfood",
    soakingTimeMin: 4,
    soakingTimeMax: 6,
    soakingTimeUnit: "hours",
    benefits: ["Hair growth", "Calcium", "Strength", "Postpartum"],
    bestPairings: ["Almond", "Raisins", "Dates"],
    description: "Traditional for hair and bone health; soaking improves bioavailability.",
  },
  {
    id: "raisins",
    name: "Raisins",
    category: "global_superfood",
    soakingTimeMin: 30,
    soakingTimeMax: 60,
    soakingTimeUnit: "minutes",
    benefits: ["Iron", "Energy", "Digestion", "Antioxidants"],
    bestPairings: ["Almond", "Aliv", "Dates"],
    description: "Quick soak plumps raisins and enhances natural sweetness.",
  },
  {
    id: "dates",
    name: "Dates",
    category: "global_superfood",
    soakingTimeMin: 15,
    soakingTimeMax: 30,
    soakingTimeUnit: "minutes",
    benefits: ["Energy", "Fiber", "Natural sugar", "Minerals"],
    bestPairings: ["Almond", "Raisins", "Chia"],
    description: "Brief soak softens and blends well in mixes.",
  },
];

export const GOALS = [
  { id: "gut_health", label: "Gut Health", icon: "🫀" },
  { id: "energy", label: "Energy", icon: "⚡" },
  { id: "skin_glow", label: "Skin Glow", icon: "✨" },
  { id: "hair_growth", label: "Hair Growth", icon: "💇" },
  { id: "weight_loss", label: "Weight Loss", icon: "🏃" },
  { id: "immunity", label: "Immunity", icon: "🛡️" },
] as const;

export type GoalId = (typeof GOALS)[number]["id"];

export const GOAL_PAIRINGS: Record<GoalId, { seedIds: string[]; name: string; description: string }[]> = {
  gut_health: [
    { seedIds: ["fenugreek", "cumin", "fennel"], name: "Gut Soother", description: "Fenugreek + Cumin + Fennel for digestion and bloating relief." },
    { seedIds: ["fennel", "ajwain", "coriander"], name: "Digestive Trio", description: "Classic Ayurvedic combination for gut balance." },
  ],
  energy: [
    { seedIds: ["almond", "raisins", "dates"], name: "Morning Boost", description: "Natural sugars and nutrients for sustained energy." },
    { seedIds: ["chia", "flax", "almond"], name: "Omega Energy", description: "Healthy fats and fiber for all-day vitality." },
  ],
  skin_glow: [
    { seedIds: ["chia", "almond", "raisins"], name: "Skin Glow Mix", description: "Vitamin E, omega-3, and antioxidants for radiant skin." },
    { seedIds: ["flax", "almond", "coriander"], name: "Radiant Blend", description: "Supports collagen and skin hydration." },
  ],
  hair_growth: [
    { seedIds: ["aliv", "almond", "raisins"], name: "Hair Growth Mix", description: "Calcium, biotin, and iron for stronger hair." },
    { seedIds: ["fenugreek", "flax", "almond"], name: "Strength Blend", description: "Traditional hair-nourishing combination." },
  ],
  weight_loss: [
    { seedIds: ["fenugreek", "cumin", "fennel"], name: "Metabolism Mix", description: "Supports digestion and satiety." },
    { seedIds: ["chia", "flax", "fenugreek"], name: "Fiber Full", description: "High fiber for appetite control and gut health." },
  ],
  immunity: [
    { seedIds: ["cumin", "coriander", "fennel"], name: "Immunity Trio", description: "Antioxidants and traditional immune support." },
    { seedIds: ["almond", "pumpkin", "chia"], name: "Defense Blend", description: "Zinc, vitamin E, and omega-3 for immunity." },
  ],
};

export const HEALTH_GOALS = [
  { id: "skin", label: "Skin", icon: "✨" },
  { id: "hair", label: "Hair", icon: "💇" },
  { id: "gut_health", label: "Gut Health", icon: "🫀" },
  { id: "immunity", label: "Immunity", icon: "🛡️" },
  { id: "energy", label: "Energy", icon: "⚡" },
] as const;

export const HEALTH_RECOMMENDATIONS: Record<string, { seedIds: string[]; name: string; description: string }> = {
  skin: {
    seedIds: ["chia", "almond", "raisins", "flax"],
    name: "Daily Glow Soak",
    description: "Chia + Almond + Raisins + Flax. Soak overnight. Enjoy in the morning for vitamin E, omega-3, and antioxidants.",
  },
  hair: {
    seedIds: ["aliv", "almond", "raisins"],
    name: "Hair Growth Mix",
    description: "Aliv seeds + Almond + Raisin. Soak 6–8 hours. Traditional combination for stronger, healthier hair.",
  },
  gut_health: {
    seedIds: ["fenugreek", "cumin", "fennel"],
    name: "Gut Health Blend",
    description: "Fenugreek + Cumin + Fennel. Soak 6–8 hours. Supports digestion and reduces bloating.",
  },
  immunity: {
    seedIds: ["cumin", "almond", "pumpkin", "chia"],
    name: "Immunity Booster",
    description: "Cumin + Almond + Pumpkin + Chia. Soak as per individual times. Zinc, vitamin E, and antioxidants.",
  },
  energy: {
    seedIds: ["almond", "raisins", "dates", "chia"],
    name: "Energy Kickstart",
    description: "Almond + Raisins + Dates + Chia. Soak overnight or per seed. Natural energy without crash.",
  },
};

export function getSeedById(id: string): Seed | undefined {
  return SEEDS.find((s) => s.id === id);
}

export function getSeedsByIds(ids: string[]): Seed[] {
  return ids.map((id) => getSeedById(id)).filter(Boolean) as Seed[];
}
