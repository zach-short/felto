import { OUTLINE } from "@/content/outline";
import type { PathOutline } from "@/game/path";

export const PATH_OUTLINE: PathOutline = {
  units: OUTLINE.map((unit) => ({ id: unit.id, lessonIds: unit.lessons.map((lesson) => lesson.id) })),
};
