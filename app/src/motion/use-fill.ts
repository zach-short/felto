import { useEffect } from "react";
import { ReduceMotion, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

import { DIALS } from "@/config/dials";
import { motionAllowed } from "@/motion/reduced-motion";
import { useReducedMotion } from "@/motion/use-reduced-motion";

export function useFill(done: number) {
  const animate = motionAllowed("fill", useReducedMotion());
  const share = useSharedValue(done);
  useEffect(() => {
    share.set(withTiming(done, { duration: animate ? DIALS.progressFillMs : 0, reduceMotion: ReduceMotion.Never }));
  }, [done, animate, share]);
  return useAnimatedStyle(() => ({ width: `${share.get() * 100}%` }));
}
