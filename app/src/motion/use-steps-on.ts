import { useEffect } from "react";
import { useSharedValue } from "react-native-reanimated";

import type { MotionStep } from "@/motion/motion-steps";
import { motionAllowed, type MotionKind } from "@/motion/reduced-motion";
import { sequenceOf } from "@/motion/sequence";
import { useReducedMotion } from "@/motion/use-reduced-motion";

export function useStepsOn(kind: MotionKind, active: boolean, steps: () => MotionStep[], rest: number, delayMs = 0) {
  const allowed = motionAllowed(kind, useReducedMotion());
  const value = useSharedValue(rest);
  useEffect(() => {
    if (active && allowed) value.set(sequenceOf(steps(), delayMs));
  }, [active, allowed, value, steps, delayMs]);
  return value;
}
