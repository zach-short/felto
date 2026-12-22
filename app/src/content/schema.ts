import type { CardCode } from "@/cards/card";
import type { HandCategory } from "@/cards/evaluate";
import type { HandClass } from "@/cards/hand-class";
import type { Street } from "@/cards/odds";

export type ExerciseKind = "concept" | "hand-name" | "showdown" | "preflop" | "outs" | "odds";

export type Seat = "UTG" | "HJ" | "CO" | "BTN" | "SB" | "BB";
export type OpenSeat = Exclude<Seat, "BB">;
export const OPEN_SEATS: readonly OpenSeat[] = ["UTG", "HJ", "CO", "BTN", "SB"];

export type PreflopAction = "fold" | "raise";
export type CallDecision = "call" | "fold";

export type OpeningChart = Readonly<Record<OpenSeat, readonly HandClass[]>>;

interface ExerciseBase<K extends ExerciseKind, O> {
  readonly id: string;
  readonly kind: K;
  readonly prompt: string;
  readonly options: readonly O[];
  readonly answer: number;
  readonly explanation: string;
}

export type ConceptExercise = ExerciseBase<"concept", string>;

export interface HandNameExercise extends ExerciseBase<"hand-name", HandCategory> {
  readonly cards: readonly CardCode[];
}

export interface ShowdownExercise extends ExerciseBase<"showdown", readonly number[]> {
  readonly board: readonly CardCode[];
  readonly players: readonly (readonly [CardCode, CardCode])[];
}

export interface PreflopExercise extends ExerciseBase<"preflop", PreflopAction> {
  readonly seat: OpenSeat;
  readonly hole: readonly [CardCode, CardCode];
}

export interface OutsExercise extends ExerciseBase<"outs", number> {
  readonly hole: readonly [CardCode, CardCode];
  readonly board: readonly CardCode[];
  readonly target: HandCategory;
}

export interface PotOddsExercise extends ExerciseBase<"odds", number> {
  readonly ask: "pot-odds";
  readonly pot: number;
  readonly bet: number;
}

export interface EquityExercise extends ExerciseBase<"odds", number> {
  readonly ask: "equity";
  readonly outs: number;
  readonly street: Street;
  readonly cardsToCome: 1 | 2;
}

export interface CallExercise extends ExerciseBase<"odds", CallDecision> {
  readonly ask: "call";
  readonly pot: number;
  readonly bet: number;
  readonly outs: number;
  readonly street: Street;
  readonly cardsToCome: 1 | 2;
}

export type OddsExercise = PotOddsExercise | EquityExercise | CallExercise;

export type Exercise =
  | ConceptExercise
  | HandNameExercise
  | ShowdownExercise
  | PreflopExercise
  | OutsExercise
  | OddsExercise;

export interface Lesson {
  readonly id: string;
  readonly title: string;
  readonly exercises: readonly Exercise[];
}

export interface Unit {
  readonly id: UnitId;
  readonly title: string;
  readonly lessons: readonly Lesson[];
}

export type UnitId = "hands" | "table" | "preflop" | "odds";
