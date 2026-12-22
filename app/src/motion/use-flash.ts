import { useAnimatedStyle } from "react-native-reanimated";

import { flashSteps } from "@/motion/answer-steps";
import { useStepsOn } from "@/motion/use-steps-on";

export function useFlash(active: boolean) {
  const opacity = useStepsOn("fade", active, flashSteps, 0);
  return useAnimatedStyle(() => ({ opacity: opacity.get() }));
}
