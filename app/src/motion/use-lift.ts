import { useEffect } from "react";
import { ReduceMotion, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

import { DIALS } from "@/config/dials";
import { motionAllowed } from "@/motion/reduced-motion";
import { useReducedMotion } from "@/motion/use-reduced-motion";

export function useLift(lifted: boolean) {
  const animate = motionAllowed("lift", useReducedMotion());
  const offset = useSharedValue(lifted ? -DIALS.chooseLift : 0);
  useEffect(() => {
    const to = lifted ? -DIALS.chooseLift : 0;
    offset.set(withTiming(to, { duration: animate ? DIALS.liftMs : 0, reduceMotion: ReduceMotion.Never }));
  }, [lifted, animate, offset]);
  return useAnimatedStyle(() => ({ transform: [{ translateY: offset.get() }] }));
}
