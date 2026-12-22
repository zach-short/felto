import { UNITS } from "@/content/catalog";
import type { Exercise } from "@/content/schema";

export function unitExercises(unitId: string): readonly Exercise[] | null {
  const unit = UNITS.find((candidate) => candidate.id === unitId);
  return unit ? unit.lessons.flatMap((lesson) => lesson.exercises) : null;
}

export function exercisesByIds(pool: readonly Exercise[], ids: readonly string[]): Exercise[] {
  const byId = new Map(pool.map((exercise) => [exercise.id, exercise]));
  return ids.flatMap((id) => byId.get(id) ?? []);
}

export function clockSeed(now: Date): number {
  return Math.floor(now.getTime() / 1000) >>> 0;
}
