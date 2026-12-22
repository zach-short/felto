import { useEffect } from "react";
import { Easing, ReduceMotion, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

import { DIALS } from "@/config/dials";
import { motionAllowed } from "@/motion/reduced-motion";
import { useReducedMotion } from "@/motion/use-reduced-motion";

export function useRoll(from: number, to: number, cell: number) {
  const allowed = motionAllowed("roll", useReducedMotion());
  const index = useSharedValue(allowed ? from : to);
  useEffect(() => {
    const timing = { duration: allowed ? DIALS.rollMs : 0, easing: Easing.out(Easing.cubic), reduceMotion: ReduceMotion.Never };
    index.set(withTiming(to, timing));
  }, [allowed, to, index]);
  return useAnimatedStyle(() => ({ transform: [{ translateY: -index.get() * cell }] }));
}
