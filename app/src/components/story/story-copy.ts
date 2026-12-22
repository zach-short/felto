export const STORY_DONE = "Back to the path";

export const STORY_CLOSE_LABEL = "Close the story";

export const STORY_MISSING = { title: "Story not found.", line: "This unit has no story yet." } as const;

export const STORY_ACTION_LABELS = { next: "Next slide", previous: "Previous slide" } as const;

export function storyButtonLabel(unitTitle: string): string {
  return `Learn about ${unitTitle.toLowerCase()}`;
}

export function slidePosition(index: number, count: number): string {
  return `Slide ${index + 1} of ${count}`;
}
