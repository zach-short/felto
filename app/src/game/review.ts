import { DIALS } from "@/config/dials";
import type { PlayerState } from "@/game/player-state";
import { shuffled } from "@/game/seeded-random";

export function reviewSet(
  state: PlayerState,
  unitExerciseIds: readonly string[],
  seed: number,
): string[] {
  const missed = unitExerciseIds.filter((id) => state.missedExercises.includes(id));
  const misses = missed.slice(0, DIALS.reviewMaxSize);
  const rest = unitExerciseIds.filter((id) => !misses.includes(id));
  const fill = shuffled(rest, seed).slice(0, DIALS.reviewMaxSize - misses.length);
  return [...misses, ...fill];
}
