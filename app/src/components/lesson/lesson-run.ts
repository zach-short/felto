import type { CastRole } from "@/content/cast";
import type { Exercise } from "@/content/schema";
import type { SessionKind, SessionResult } from "@/game/session";

export type RunKind = SessionKind | "placement";

export type Session<Kind extends RunKind = RunKind> = {
  kind: Kind;
  id: string;
  host: CastRole;
  exercises: readonly Exercise[];
};

export function costsLives(session: Pick<Session, "kind">): boolean {
  return session.kind === "lesson" || session.kind === "boss";
}

export function showsHearts(session: Pick<Session, "kind">): boolean {
  return session.kind !== "practice" && session.kind !== "placement";
}

export type RunPhase = "answering" | "feedback" | "finished" | "out-of-lives";

export type RunState = {
  index: number;
  choice: number | null;
  phase: RunPhase;
  answered: number;
  right: number;
  lastRight: boolean;
};

export type RunEvent =
  | { type: "choose"; choice: number }
  | { type: "check"; answer: number }
  | { type: "continue"; size: number; livesLeft: number };

export const RUN_START: RunState = {
  index: 0,
  choice: null,
  phase: "answering",
  answered: 0,
  right: 0,
  lastRight: false,
};

export function runStep(run: RunState, event: RunEvent): RunState {
  if (event.type === "choose") return run.phase === "answering" ? { ...run, choice: event.choice } : run;
  if (event.type === "check") return checked(run, event.answer);
  return continued(run, event.size, event.livesLeft);
}

function checked(run: RunState, answer: number): RunState {
  if (run.phase !== "answering" || run.choice === null) return run;
  const lastRight = run.choice === answer;
  const right = run.right + (lastRight ? 1 : 0);
  return { ...run, phase: "feedback", answered: run.answered + 1, right, lastRight };
}

function continued(run: RunState, size: number, livesLeft: number): RunState {
  if (run.phase !== "feedback") return run;
  if (run.index + 1 >= size) return { ...run, phase: "finished" };
  if (livesLeft <= 0) return { ...run, phase: "out-of-lives" };
  return { ...run, index: run.index + 1, choice: null, phase: "answering" };
}

export function runResult(run: RunState, lessonId: string, size: number): SessionResult {
  return sessionResult(run, { kind: "lesson", id: lessonId }, size);
}

export function sessionResult(run: RunState, session: { kind: SessionKind; id: string }, size: number): SessionResult {
  return { kind: session.kind, id: session.id, size, answered: run.answered, right: run.right };
}
