import { getSeedById, getSeedsByIds, type Seed, GOAL_PAIRINGS, HEALTH_RECOMMENDATIONS, type GoalId } from "@/data/seeds";

export interface SoakingResult {
  seedId: string;
  seedName: string;
  timeMin: number;
  timeMax: number;
  unit: "minutes" | "hours";
  displayTime: string;
  benefits: string[];
  explanation: string;
}

export interface BatchSoakingSummary {
  batchMinHours: number;
  batchMaxHours: number;
  driverSeedId: string;
  driverSeedName: string;
}

function toHours(value: number, unit: "minutes" | "hours"): number {
  return unit === "hours" ? value : value / 60;
}

export function calculateSoaking(seedIds: string[]): SoakingResult[] {
  const results: SoakingResult[] = [];
  const seen = new Set<string>();
  for (const id of seedIds) {
    if (seen.has(id)) continue;
    const seed = getSeedById(id);
    if (!seed) continue;
    seen.add(id);
    const displayTime =
      seed.soakingTimeMin === seed.soakingTimeMax
        ? `${seed.soakingTimeMin} ${seed.soakingTimeUnit}`
        : `${seed.soakingTimeMin}–${seed.soakingTimeMax} ${seed.soakingTimeUnit}`;
    results.push({
      seedId: seed.id,
      seedName: seed.name,
      timeMin: seed.soakingTimeMin,
      timeMax: seed.soakingTimeMax,
      unit: seed.soakingTimeUnit,
      displayTime,
      benefits: seed.benefits,
      explanation: seed.description,
    });
  }
  return results.sort((a, b) => (a.unit === "hours" ? (b.unit === "minutes" ? 1 : a.timeMax - b.timeMax) : (b.unit === "hours" ? -1 : a.timeMax - b.timeMax)));
}

export function summarizeBatchSoaking(results: SoakingResult[]): BatchSoakingSummary | null {
  if (!results.length) return null;

  let batchMinHours = 0;
  let batchMaxHours = 0;
  let driver: SoakingResult | null = null;

  for (const r of results) {
    const minH = toHours(r.timeMin, r.unit);
    const maxH = toHours(r.timeMax, r.unit);
    if (minH > batchMinHours) batchMinHours = minH;
    if (maxH > batchMaxHours) {
      batchMaxHours = maxH;
      driver = r;
    }
  }

  if (!driver) driver = results[0];

  return {
    batchMinHours,
    batchMaxHours,
    driverSeedId: driver.seedId,
    driverSeedName: driver.seedName,
  };
}

export interface PairingSuggestion {
  name: string;
  description: string;
  seeds: Seed[];
}

export function getPairingSuggestions(goalId: GoalId): PairingSuggestion[] {
  const pairs = GOAL_PAIRINGS[goalId] ?? [];
  return pairs.map((p) => ({
    name: p.name,
    description: p.description,
    seeds: getSeedsByIds(p.seedIds),
  }));
}

export function getHealthRecommendation(goalKey: string) {
  return HEALTH_RECOMMENDATIONS[goalKey] ?? null;
}
