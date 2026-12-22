import { DIALS } from "@/config/dials";
import type { GtoAction } from "@/gto/key";

// Every field is plain JSON (times are epoch milliseconds), because the data module stores this
// value as one JSON string (BD-8). A change to this shape needs a new stored version and a
// migration (rule Q2).
export type PlayerState = {
  lives: number;
  livesClock: number;
  gems: number;
  xp: number;
  streak: { length: number; lastDay: string | null };
  freezes: number;
  finishedLessons: string[];
  passedBosses: string[];
  placedUnits: string[];
  openedChests: string[];
  chestSeed: number;
  missedExercises: string[];
  onboarded: boolean;
  placement: PlacementResult;
  settings: Settings;
  gto: GtoRecord;
};

export type GtoRecord = { day: string | null; handsToday: number; sessions: GtoSessionRecord[] };

export type GtoSessionRecord = {
  day: string;
  firstSeed: number;
  hands: number;
  decisions: number;
  mistakes: number;
  costBb: number;
  worst: GtoWorst | null;
};

export type GtoWorst = { seed: number; actions: GtoAction[]; decision: number };

export type PlacementResult = "not-taken" | "passed" | "failed";

export type ReminderSetting = { on: boolean; hour: number; minute: number };

export type Settings = { sound: boolean; haptics: boolean; loganMode: boolean; reminder: ReminderSetting };

export function defaultReminder(): ReminderSetting {
  return { on: true, hour: DIALS.reminderHour, minute: DIALS.reminderMinute };
}

export function freshState(now: Date): PlayerState {
  return {
    lives: DIALS.maxLives,
    livesClock: now.getTime(),
    gems: 0,
    xp: 0,
    streak: { length: 0, lastDay: null },
    freezes: 0,
    finishedLessons: [],
    passedBosses: [],
    placedUnits: [],
    openedChests: [],
    chestSeed: now.getTime() >>> 0,
    missedExercises: [],
    onboarded: false,
    placement: "not-taken",
    settings: { sound: true, haptics: true, loganMode: false, reminder: defaultReminder() },
    gto: freshGtoRecord(),
  };
}

export function freshGtoRecord(): GtoRecord {
  return { day: null, handsToday: 0, sessions: [] };
}

export function withItem(list: readonly string[], item: string): string[] {
  return list.includes(item) ? [...list] : [...list, item];
}
