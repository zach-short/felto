import { useEffect, useEffectEvent, useState } from "react";
import { StyleSheet, View } from "react-native";
import LottieView, { type AnimationObject } from "lottie-react-native";

import burst from "@art/lottie/burst.json";
import chipFlyUp from "@art/lottie/chip_fly_up.json";
import confetti from "@art/lottie/confetti.json";
import flameFlicker from "@art/lottie/flame_flicker.json";
import gemFlyUp from "@art/lottie/gem_fly_up.json";
import sparkleShower from "@art/lottie/sparkle_shower.json";

import { EFFECT_LOOPS, effectHeight, effectMode, type EffectName } from "@/art/effects";
import { motionAllowed } from "@/motion/reduced-motion";
import { useReducedMotion } from "@/motion/use-reduced-motion";

const SOURCES: Record<EffectName, AnimationObject> = {
  burst,
  confetti,
  sparkle_shower: sparkleShower,
  gem_fly_up: gemFlyUp,
  chip_fly_up: chipFlyUp,
  flame_flicker: flameFlicker,
};

type EffectProps = {
  name: EffectName;
  width: number;
  loop?: boolean;
  onEnd?: () => void;
};

export function Effect({ name, width, loop = EFFECT_LOOPS[name], onEnd }: EffectProps) {
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const mode = effectMode(loop, motionAllowed("particles", reduced), failed);
  const end = useEffectEvent(() => onEnd?.());
  useEffect(() => {
    if (mode === "none") end();
  }, [mode]);
  if (mode === "none") return null;
  const source = SOURCES[name];
  return (
    <View
      style={[styles.stage, { width, height: effectHeight(width, source) }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <LottieView
        source={source}
        autoPlay={mode === "play"}
        loop={loop}
        progress={mode === "still" ? 0 : undefined}
        onAnimationFinish={(cancelled) => cancelled || onEnd?.()}
        onAnimationFailure={() => setFailed(true)}
        style={styles.fill}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { pointerEvents: "none" },
  fill: { flex: 1 },
});
