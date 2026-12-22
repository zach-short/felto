import { useAnimatedStyle } from "react-native-reanimated";

import { DIALS } from "@/config/dials";
import type { MotionStep } from "@/motion/motion-steps";
import { useStepsOn } from "@/motion/use-steps-on";

function burstSteps(): MotionStep[] {
  return [
    { to: 0, ms: 0 },
    { to: 1, ms: DIALS.particleMs },
  ];
}

export function useBurst(active: boolean, angle: number) {
  const flight = useStepsOn("particles", active, burstSteps, 1);
  const distance = DIALS.burstDistance;
  const smallest = DIALS.sparkleMinScale;
  return useAnimatedStyle(() => {
    const reach = flight.get() * distance;
    return {
      opacity: 1 - flight.get() * flight.get(),
      transform: [
        { translateX: Math.cos(angle) * reach },
        { translateY: Math.sin(angle) * reach },
        { scale: 1 - (1 - smallest) * flight.get() },
      ],
    };
  });
}
