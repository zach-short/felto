import { DIALS } from "@/config/dials";
import { bossPasses } from "@/game/boss";
import { isDealtId } from "@/game/dealt-slots";
import { spendLife } from "@/game/lives";
import type { PlayerState } from "@/game/player-state";
import { withItem } from "@/game/player-state";
import { recordFinishDay } from "@/game/streak";

export type SessionKind = "lesson" | "boss" | "review" | "practice";

export type Answer = { kind: SessionKind; exerciseId: string; right: boolean };

export type SessionResult = {
  kind: SessionKind;
  id: string;
  size: number;
  answered: number;
  right: number;
};

export function recordAnswer(state: PlayerState, answer: Answer, now: Date): PlayerState {
  const { kind, exerciseId, right } = answer;
  if (kind === "review" && right) {
    return { ...state, missedExercises: state.missedExercises.filter((id) => id !== exerciseId) };
  }
  if (right || (kind !== "lesson" && kind !== "boss")) return state;
  const spent = spendLife(state, now);
  if (isDealtId(exerciseId)) return spent;
  return { ...spent, missedExercises: withItem(state.missedExercises, exerciseId) };
}

const FIXED_SIZE: Record<Exclude<SessionKind, "review">, number> = {
  lesson: DIALS.exercisesPerLesson,
  boss: DIALS.bossDraw,
  practice: DIALS.practiceSetSize,
};

export function isPlayedToEnd(result: SessionResult): boolean {
  const { kind, size, answered, right } = result;
  const sizeOk =
    kind === "review" ? size >= 1 && size <= DIALS.reviewMaxSize : size === FIXED_SIZE[kind];
  return sizeOk && answered === size && right >= 0 && right <= answered;
}

export function finishSession(state: PlayerState, result: SessionResult, now: Date): PlayerState {
  if (!isPlayedToEnd(result)) return state;
  const xpEach = result.kind === "practice" ? DIALS.practiceXpPerRight : DIALS.xpPerRightAnswer;
  const counted = recordFinishDay({ ...state, xp: state.xp + result.right * xpEach }, now);
  if (result.kind === "lesson") {
    return { ...counted, finishedLessons: withItem(counted.finishedLessons, result.id) };
  }
  if (result.kind === "boss" && bossPasses(result.right)) {
    return { ...counted, passedBosses: withItem(counted.passedBosses, result.id) };
  }
  return counted;
}
