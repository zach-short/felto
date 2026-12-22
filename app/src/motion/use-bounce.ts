import { useAnimatedStyle } from "react-native-reanimated";

import { bounceSteps } from "@/motion/motion-steps";
import { useStepsOn } from "@/motion/use-steps-on";

export function useBounce(active: boolean, delayMs = 0) {
  const scale = useStepsOn("bounce", active, bounceSteps, 1, delayMs);
  return useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));
}
