import type { UnitId } from "@/content/schema";
import { unitDone } from "@/game/path";
import type { PlayerState } from "@/game/player-state";

import type { DrillKind } from "./deal";

export const OPENED_BY: Readonly<Record<DrillKind, UnitId>> = {
  "hand-name": "hands",
  showdown: "hands",
  preflop: "preflop",
  outs: "odds",
  odds: "odds",
};

const ORDER: readonly DrillKind[] = ["hand-name", "showdown", "preflop", "outs", "odds"];

export function openKinds(state: PlayerState): DrillKind[] {
  return ORDER.filter((kind) => unitDone(state, OPENED_BY[kind]));
}
