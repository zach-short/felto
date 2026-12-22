import { useAnimatedStyle } from "react-native-reanimated";

import { shakeSteps } from "@/motion/answer-steps";
import { useStepsOn } from "@/motion/use-steps-on";

export function useShake(active: boolean) {
  const offset = useStepsOn("shake", active, shakeSteps, 0);
  return useAnimatedStyle(() => ({ transform: [{ translateX: offset.get() }] }));
}
