import { DIALS } from "@/config/dials";
import type { Exercise, ExerciseKind } from "@/content/schema";

import { dealHandName } from "./hand-name";
import { dealOdds } from "./odds";
import { dealOuts } from "./outs";
import { dealPreflop } from "./preflop";
import { childSeed, pickOne, randomFrom } from "./random";
import { dealShowdown } from "./showdown";

export type DrillKind = Exclude<ExerciseKind, "concept">;

export const DEALERS: Readonly<Record<DrillKind, (seed: number) => Exercise>> = {
  "hand-name": dealHandName,
  showdown: dealShowdown,
  preflop: dealPreflop,
  outs: dealOuts,
  odds: dealOdds,
};

export function dealExercise(kind: DrillKind, seed: number): Exercise {
  return DEALERS[kind](seed);
}

export function dealSet(kinds: readonly DrillKind[], seed: number, size: number = DIALS.practiceSetSize): Exercise[] {
  if (kinds.length === 0) throw new Error("no kind is open for practice yet");
  const random = randomFrom(seed);
  return Array.from({ length: size }, (_, i) => {
    const [kind, child] = [pickOne(random, kinds), childSeed(random)];
    return { ...dealExercise(kind, child), id: `practice-${seed >>> 0}-${i + 1}-${kind}-${child}` };
  });
}
