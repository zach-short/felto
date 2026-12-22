import { useEffect, useState } from "react";

import { DIALS } from "@/config/dials";
import { evenSteps } from "@/motion/answer-steps";
import { useStepsOn } from "@/motion/use-steps-on";

function bobSteps() {
  return evenSteps([-DIALS.idleBobDistance, 0], DIALS.idleBobMs);
}

export function useTalkBob(talking: boolean) {
  const [beat, setBeat] = useState(0);
  useEffect(() => {
    if (!talking) return;
    const timer = setInterval(() => setBeat((n) => n + 1), DIALS.idleBobMs / 2);
    return () => clearInterval(timer);
  }, [talking]);
  const rise = useStepsOn("bob", talking && beat % 2 === 0, bobSteps, 0);
  return { transform: [{ translateY: rise }] };
}
