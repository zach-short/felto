import type { RunEvent, RunState } from "@/components/lesson/lesson-run";
import type { Exercise } from "@/content/schema";
import { safely } from "@/feedback/safely";

export type CheckEffects = {
  dispatch: (event: RunEvent) => void;
  record: (right: boolean) => void;
  showWords: (exercise: Exercise) => void;
  playRight: () => void;
  playWrong: () => void;
};

export function performCheck(run: RunState, exercise: Exercise, checkedFor: { current: number }, effects: CheckEffects): void {
  if (run.phase !== "answering" || run.choice === null || checkedFor.current === run.answered) return;
  checkedFor.current = run.answered;
  const right = run.choice === exercise.answer;
  effects.dispatch({ type: "check", answer: exercise.answer });
  effects.record(right);
  effects.showWords(exercise);
  safely(right ? effects.playRight : effects.playWrong);
}

export type ContinueEffects = {
  dispatch: (event: RunEvent) => void;
  livesLeft: () => number;
  finish: () => void;
  playFinish: () => void;
};

export function performContinue(run: RunState, size: number, movedOnFrom: { current: number }, effects: ContinueEffects): void {
  if (run.phase !== "feedback" || movedOnFrom.current === run.answered) return;
  movedOnFrom.current = run.answered;
  const last = run.index + 1 >= size;
  effects.dispatch({ type: "continue", size, livesLeft: effects.livesLeft() });
  if (!last) return;
  effects.finish();
  safely(effects.playFinish);
}

export function runCounted(run: RunState, size: number): boolean {
  return run.phase === "finished" && run.answered === size;
}

export type SheetDismiss = "continue" | "ask-to-leave";

export function sheetDismissAction(os: string): SheetDismiss {
  return os === "android" ? "ask-to-leave" : "continue";
}
