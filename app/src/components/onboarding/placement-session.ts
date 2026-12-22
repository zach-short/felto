import { exercisesByIds, unitExercises } from "@/components/boss/unit-exercises";
import type { Session } from "@/components/lesson/lesson-run";
import { DIALS } from "@/config/dials";
import { shuffled } from "@/game/seeded-random";
import type { PlayerState } from "@/game/player-state";

export const PLACEMENT_UNITS = ["hands", "table"] as const;

export function drawPlacement(seed: number): string[] {
  const share = Math.ceil(DIALS.placementSize / PLACEMENT_UNITS.length);
  const ids = PLACEMENT_UNITS.flatMap((unitId, index) => {
    const pool = (unitExercises(unitId) ?? []).map((exercise) => exercise.id);
    return shuffled(pool, seed + index).slice(0, share);
  });
  return shuffled(ids, seed).slice(0, DIALS.placementSize);
}

export type PlacementAccess = { kind: "open"; session: Session<"placement"> } | { kind: "taken" };

export function placementAccess(state: PlayerState, seed: number): PlacementAccess {
  if (state.placement !== "not-taken") return { kind: "taken" };
  const pool = PLACEMENT_UNITS.flatMap((unitId) => unitExercises(unitId) ?? []);
  const exercises = exercisesByIds(pool, drawPlacement(seed));
  return { kind: "open", session: { kind: "placement", id: `placement-${seed >>> 0}`, host: "fish", exercises } };
}
