import { storyHands } from "./hands";
import type { Story } from "./schema";

export const STORIES: readonly Story[] = [storyHands];

export function storyFor(unitId: string): Story | null {
  return STORIES.find((story) => story.unit === unitId) ?? null;
}
