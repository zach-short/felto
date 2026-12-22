import { DIALS } from "@/config/dials";
import type { PathOutline } from "@/game/path";
import type { PlayerState } from "@/game/player-state";

const PLACED_UNIT_COUNT = 2;

export type PlacementRun = { size: number; answered: number; right: number };

function isWholeCheck({ size, answered, right }: PlacementRun): boolean {
  return size === DIALS.placementSize && answered === size && right >= 0 && right <= answered;
}

export function finishPlacement(
  state: PlayerState,
  run: PlacementRun,
  outline: PathOutline,
): PlayerState {
  if (state.placement !== "not-taken" || !isWholeCheck(run)) return state;
  if (run.right < DIALS.placementPassRight) return { ...state, placement: "failed" };
  const units = outline.units.slice(0, PLACED_UNIT_COUNT);
  const lessonIds = units.flatMap((unit) => unit.lessonIds);
  const finishedLessons = [...new Set([...state.finishedLessons, ...lessonIds])];
  const placedUnits = [...new Set([...state.placedUnits, ...units.map((unit) => unit.id)])];
  return { ...state, placement: "passed", finishedLessons, placedUnits };
}

export function completeOnboarding(state: PlayerState): PlayerState {
  return state.onboarded ? state : { ...state, onboarded: true };
}
