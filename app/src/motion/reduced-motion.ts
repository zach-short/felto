import { DIALS } from "@/config/dials";

export type MotionKind = "press" | "fade" | "lift" | "rise" | "fill" | "slide" | (typeof DIALS.reducedMotionSkips)[number];

export function motionAllowed(kind: MotionKind, reduced: boolean): boolean {
  if (!reduced) return true;
  return !DIALS.reducedMotionSkips.some((skipped) => skipped === kind);
}
