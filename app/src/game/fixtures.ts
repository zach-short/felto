import { DIALS } from "@/config/dials";
import { chestPrize } from "@/game/chest";
import { addDays, dayKey } from "@/game/day-key";
import type { PathOutline } from "@/game/path";
import { completeOnboarding, finishPlacement } from "@/game/placement";
import type { PlayerState } from "@/game/player-state";
import { freshState } from "@/game/player-state";

export const FIXTURE_NAMES = ["fresh", "unit1-mid", "zero-lives", "boss-ready", "placed", "all-done", "streak-eve"] as const;

export type FixtureName = (typeof FIXTURE_NAMES)[number];

export function isFixtureName(name: string): name is FixtureName {
  return (FIXTURE_NAMES as readonly string[]).includes(name);
}

export function fixtureState(name: FixtureName, outline: PathOutline, now: Date): PlayerState {
  if (name === "fresh") return freshState(now);
  if (name === "unit1-mid") return unitOneState(outline, now, 3, 2);
  if (name === "zero-lives") return unitOneState(outline, now, 3, 0);
  if (name === "placed") return placedState(outline, now);
  if (name === "all-done") return allDoneState(outline, now);
  if (name === "streak-eve") return streakEveState(outline, now);
  return unitOneState(outline, now, DIALS.lessonsPerUnit, DIALS.maxLives);
}

function placedState(outline: PathOutline, now: Date): PlayerState {
  const size = DIALS.placementSize;
  const run = { size, answered: size, right: DIALS.placementPassRight };
  return completeOnboarding(finishPlacement(freshState(now), run, outline));
}

function allDoneState(outline: PathOutline, now: Date): PlayerState {
  const unitIds = outline.units.map((unit) => unit.id);
  const finishedLessons = outline.units.flatMap((unit) => [...unit.lessonIds]);
  const sessions = finishedLessons.length + unitIds.length;
  const start = unitOneState(outline, now, 0, DIALS.maxLives);
  return {
    ...start,
    gems: unitIds.reduce((sum, unitId) => sum + chestPrize(start, unitId), 0),
    xp: sessions * 8 * DIALS.xpPerRightAnswer,
    finishedLessons,
    passedBosses: unitIds,
    openedChests: unitIds,
  };
}

function streakEveState(outline: PathOutline, now: Date): PlayerState {
  const mid = unitOneState(outline, now, 3, DIALS.maxLives);
  return { ...mid, xp: 940, streak: { length: 6, lastDay: addDays(dayKey(now), -1) } };
}

function unitOneState(outline: PathOutline, now: Date, lessons: number, lives: number): PlayerState {
  const unitOne = outline.units[0];
  const finishedLessons = unitOne ? unitOne.lessonIds.slice(0, lessons) : [];
  return {
    ...freshState(now),
    onboarded: true,
    lives,
    gems: 20,
    xp: finishedLessons.length * 8 * DIALS.xpPerRightAnswer,
    streak: { length: 4, lastDay: addDays(dayKey(now), -1) },
    finishedLessons,
  };
}
