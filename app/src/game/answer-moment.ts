import { parseCards } from "@/cards/card";
import { showdownValues } from "@/cards/showdown";
import { DIALS } from "@/config/dials";
import type { Exercise } from "@/content/schema";

export type AnswerMoment = "royal_flush" | "all_in_win" | "hot_streak";

export function answerMoment(exercise: Exercise, history: readonly boolean[]): AnswerMoment | null {
  if (history.at(-1) !== true) return null;
  if (isRoyalFlush(exercise)) return "royal_flush";
  if (isAllInCall(exercise)) return "all_in_win";
  return isHotStreak(history) ? "hot_streak" : null;
}

function isRoyalFlush(exercise: Exercise): boolean {
  if (exercise.kind === "hand-name") return exercise.options[exercise.answer] === "royal-flush";
  if (exercise.kind !== "showdown") return false;
  const values = showdownValues(parseCards(exercise.board), exercise.players.map((hole) => parseCards(hole)));
  return exercise.options[exercise.answer].some((player) => values[player].category === "royal-flush");
}

function isAllInCall(exercise: Exercise): boolean {
  if (exercise.kind !== "odds" || exercise.ask !== "call") return false;
  return exercise.cardsToCome === 2 && exercise.options[exercise.answer] === "call";
}

function isHotStreak(history: readonly boolean[]): boolean {
  return firstRunEnd(history) === history.length - 1;
}

function firstRunEnd(history: readonly boolean[]): number {
  let run = 0;
  for (const [index, right] of history.entries()) {
    run = right ? run + 1 : 0;
    if (run === DIALS.hotStreakRun) return index;
  }
  return -1;
}
