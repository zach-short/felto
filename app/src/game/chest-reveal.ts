import type { ChestTier } from "@/game/chest-tier";
import { CHEST_TIERS, chestDrawSeed } from "@/game/chest-tier";
import { shuffled } from "@/game/seeded-random";

export const CHANCE_TAPS = 3;

export type RevealStep = "shake" | "upgrade" | "open";

export type RevealTap = { step: RevealStep; shows: ChestTier };

export function revealPlan(seed: number, unitId: string, tier: ChestTier): RevealTap[] {
  const upgrades = upgradeTaps(seed, unitId, CHEST_TIERS.indexOf(tier));
  const chances = Array.from({ length: CHANCE_TAPS }, (_, tap): RevealTap => {
    const reached = upgrades.filter((upgrade) => upgrade <= tap).length;
    return { step: upgrades.includes(tap) ? "upgrade" : "shake", shows: CHEST_TIERS[reached] };
  });
  return [...chances, { step: "open", shows: tier }];
}

function upgradeTaps(seed: number, unitId: string, count: number): number[] {
  const taps = Array.from({ length: CHANCE_TAPS }, (_, tap) => tap);
  return shuffled(taps, chestDrawSeed(seed, unitId, "reveal")).slice(0, count);
}
