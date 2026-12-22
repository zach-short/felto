import { useAnimatedStyle } from "react-native-reanimated";

import { tiltSteps } from "@/motion/answer-steps";
import { useStepsOn } from "@/motion/use-steps-on";

export function useTilt(active: boolean, delayMs = 0) {
  const angle = useStepsOn("tilt", active, tiltSteps, 0, delayMs);
  return useAnimatedStyle(() => ({ transform: [{ rotate: `${angle.get()}deg` }] }));
}
