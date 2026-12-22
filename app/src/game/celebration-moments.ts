import { DIALS } from "@/config/dials";
import { dayKey } from "@/game/day-key";
import type { PlayerState } from "@/game/player-state";

export type StateMoment =
  | { name: "welcome" }
  | { name: "streak_extended" | "streak_milestone"; count: number }
  | { name: "xp_milestone"; count: number };

const STREAK_MILESTONES: readonly number[] = DIALS.streakMilestones;
const XP_MILESTONES: readonly number[] = DIALS.xpMilestones;

export function stateMoments(before: PlayerState, after: PlayerState, now: Date): StateMoment[] {
  if (before.chestSeed !== after.chestSeed) return [];
  const found = [welcomeMoment(before, after), streakMoment(before, after, now), xpMoment(before, after)];
  return found.filter((moment) => moment !== null);
}

function welcomeMoment(before: PlayerState, after: PlayerState): StateMoment | null {
  return !before.onboarded && after.onboarded ? { name: "welcome" } : null;
}

function streakMoment(before: PlayerState, after: PlayerState, now: Date): StateMoment | null {
  const { lastDay, length } = after.streak;
  if (lastDay !== dayKey(now) || lastDay === before.streak.lastDay) return null;
  return { name: STREAK_MILESTONES.includes(length) ? "streak_milestone" : "streak_extended", count: length };
}

function xpMoment(before: PlayerState, after: PlayerState): StateMoment | null {
  const passed = XP_MILESTONES.filter((mark) => before.xp < mark && mark <= after.xp);
  return passed.length === 0 ? null : { name: "xp_milestone", count: Math.max(...passed) };
}
