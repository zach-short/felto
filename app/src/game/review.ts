import { DIALS } from "@/config/dials";
import type { PlayerState } from "@/game/player-state";
import { shuffled } from "@/game/seeded-random";

export function reviewSet(
  state: PlayerState,
  unitExerciseIds: readonly string[],
  seed: number,
): string[] {
  const limit = DIALS.reviewMaxSize;
  const missed = unitExerciseIds.filter((id) => state.missedExercises.includes(id));
  if (missed.length >= limit) return missed.slice(0, limit);
  const rest = unitExerciseIds.filter((id) => !missed.includes(id));
  const fill = shuffled(rest, seed).slice(0, limit - missed.length);
  return [...missed, ...fill];
}
