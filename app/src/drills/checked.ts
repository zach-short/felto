import type { Exercise } from "@/content/schema";
import { validateExercise } from "@/content/validate";

export function checked<E extends Exercise>(exercise: E): E {
  const problems = validateExercise(exercise);
  if (problems.length) throw new Error(`dealt an invalid exercise: ${problems.join("; ")}`);
  return exercise;
}

export function dealtId(kind: string, seed: number): string {
  return `practice-${kind}-${seed >>> 0}`;
}
