import { PATH_OUTLINE } from "@/components/path/path-outline";
import { chestState } from "@/game/chest";
import type { PlayerState } from "@/game/player-state";

export type ChestMoment = "missing" | "closed" | "ready" | "just-opened" | "opened";

export function chestMoment(state: PlayerState, unitId: string, openedHere: boolean): ChestMoment {
  if (!PATH_OUTLINE.units.some((unit) => unit.id === unitId)) return "missing";
  const chest = chestState(state, unitId);
  if (chest === "opened") return openedHere ? "just-opened" : "opened";
  return chest;
}
