export type StoryState = { index: number; closing: boolean };

export type StoryEvent = { type: "back" } | { type: "forward"; size: number } | { type: "close" };

export const STORY_START: StoryState = { index: 0, closing: false };

export function storyStep(story: StoryState, event: StoryEvent): StoryState {
  if (story.closing) return story;
  if (event.type === "close") return { ...story, closing: true };
  if (event.type === "back") return story.index > 0 ? { ...story, index: story.index - 1 } : story;
  return forwarded(story, event.size);
}

function forwarded(story: StoryState, size: number): StoryState {
  if (story.index + 1 >= size) return { ...story, closing: true };
  return { ...story, index: story.index + 1 };
}
