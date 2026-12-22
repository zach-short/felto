import { seededRandom } from "@/game/seeded-random";

export type ChestTier = "common" | "rare" | "mythic" | "legendary";

export const CHEST_TIERS: readonly ChestTier[] = ["common", "rare", "mythic", "legendary"];

export type ChestOdds = Readonly<Record<ChestTier, number>>;

export type ChestDraw = "tier" | "reveal";

export function chestTier(seed: number, unitId: string, odds: ChestOdds): ChestTier {
  const total = CHEST_TIERS.reduce((sum, tier) => sum + weightOf(odds[tier]), 0);
  const roll = seededRandom(chestDrawSeed(seed, unitId, "tier"))() * total;
  let below = 0;
  for (const tier of CHEST_TIERS) {
    below += weightOf(odds[tier]);
    if (roll < below) return tier;
  }
  return "common";
}

export function chestDrawSeed(seed: number, unitId: string, draw: ChestDraw): number {
  const text = `${unitId}:${draw}`;
  let hash = (0x811c9dc5 ^ seed) >>> 0;
  for (let i = 0; i < text.length; i++) {
    hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193) >>> 0;
  }
  return hash;
}

function weightOf(weight: number): number {
  return weight > 0 && Number.isFinite(weight) ? weight : 0;
}
