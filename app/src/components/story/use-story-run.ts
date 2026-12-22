import { useRouter } from "expo-router";
import { useEffect, useReducer } from "react";
import { useWindowDimensions } from "react-native";

import { STORY_START, storyStep } from "@/components/story/story-step";
import { storyTapAction } from "@/components/story/story-tap";
import { DIALS } from "@/config/dials";

export function useStoryRun(size: number) {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [story, dispatch] = useReducer(storyStep, STORY_START);
  useEffect(() => {
    if (story.closing) router.back();
  }, [story.closing, router]);
  const forward = () => dispatch({ type: "forward", size });
  const back = () => dispatch({ type: "back" });
  const close = () => dispatch({ type: "close" });
  const tap = (x: number) => (storyTapAction(x, width, DIALS.storyBackZone) === "back" ? back() : forward());
  return { index: story.index, tap, forward, back, close };
}
