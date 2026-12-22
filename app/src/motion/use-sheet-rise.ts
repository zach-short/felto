import { useEffect } from "react";
import type { LayoutChangeEvent } from "react-native";
import { ReduceMotion, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";

import { DIALS } from "@/config/dials";
import { motionAllowed } from "@/motion/reduced-motion";
import { useReducedMotion } from "@/motion/use-reduced-motion";

export function useSheetRise(shown: boolean) {
  const animate = motionAllowed("rise", useReducedMotion());
  const height = useSharedValue(0);
  const up = useSharedValue(shown ? 1 : 0);
  useEffect(() => {
    const to = shown ? 1 : 0;
    const spring = { duration: DIALS.sheetRiseMs, dampingRatio: DIALS.sheetRiseDamping, reduceMotion: ReduceMotion.Never };
    up.set(animate ? withSpring(to, spring) : to);
  }, [shown, animate, up]);
  const onLayout = (event: LayoutChangeEvent) => height.set(event.nativeEvent.layout.height);
  const style = useAnimatedStyle(() => ({
    opacity: up.get() > 0.001 ? 1 : 0,
    transform: [{ translateY: Math.max(0, (1 - up.get()) * height.get()) }],
  }));
  return { style, onLayout };
}
