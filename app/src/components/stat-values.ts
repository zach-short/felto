import { heartsLabel } from "@/components/lesson/hearts-label";
import { livesAt } from "@/game/lives";
import type { PlayerState } from "@/game/player-state";
import { currentStreak, heldFreezes } from "@/game/streak";

export type StatValues = {
  streak: number;
  xp: number;
  lives: number;
  gems: number;
  freezes: number;
};

export function statValues(state: PlayerState, now: Date): StatValues {
  return {
    streak: currentStreak(state, now),
    xp: state.xp,
    lives: livesAt(state, now),
    gems: state.gems,
    freezes: heldFreezes(state, now),
  };
}

export type StatKind = "streak" | "freezes" | "xp" | "lives" | "gems";

export function statLabel(kind: StatKind, value: number): string {
  const one = value === 1;
  if (kind === "lives") return heartsLabel(value);
  if (kind === "freezes") return one ? "1 streak freeze" : `${value} streak freezes`;
  if (kind === "gems") return one ? "1 gem" : `${value} gems`;
  return kind === "xp" ? `${value} XP` : `${value} day streak`;
}
