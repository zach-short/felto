import { DIALS } from "@/config/dials";
import type { MotionStep } from "@/motion/motion-steps";

export function evenSteps(values: number[], ms: number): MotionStep[] {
  const leg = Math.floor(ms / values.length);
  return values.map((to, i) => ({ to, ms: i === values.length - 1 ? ms - leg * i : leg }));
}

export function shakeSteps(): MotionStep[] {
  const swings = Array.from({ length: DIALS.shakeSwings }, (_, i) => (i % 2 === 0 ? 1 : -1) * DIALS.shakeDistance);
  return evenSteps([...swings, 0], DIALS.shakeMs);
}

export function tiltSteps(): MotionStep[] {
  return evenSteps([-DIALS.tiltDegrees, DIALS.tiltDegrees / 2, 0], DIALS.tiltMs);
}

export function flashSteps(): MotionStep[] {
  return evenSteps([DIALS.flashOpacity, 0], DIALS.flashMs);
}

export function dropSteps(): { fall: MotionStep[]; shrink: MotionStep[] } {
  return {
    fall: evenSteps([DIALS.heartDropDistance, 0], DIALS.heartDropMs),
    shrink: evenSteps([DIALS.heartDropScale, 1], DIALS.heartDropMs),
  };
}
