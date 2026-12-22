import { Pressable, StyleSheet, Text, View } from "react-native";

import { DIALS } from "@/config/dials";
import { useHaptics } from "@/feedback/use-haptics";
import { useSound } from "@/feedback/use-sound";
import { MotionView } from "@/motion/motion-view";
import { usePressScale } from "@/motion/use-press-scale";
import { BUTTON_HEIGHT, RADIUS, TYPE, type ColourName } from "@/theme/tokens";
import { useTheme } from "@/theme/use-theme";

export type ButtonPaint = { face: ColourName; edge: ColourName; ink: ColourName };

export const BLUE_BUTTON: ButtonPaint = { face: "button", edge: "buttonEdge", ink: "buttonInk" };
export const QUIET_BUTTON: ButtonPaint = { face: "surface", edge: "line", ink: "text" };

type GameButtonProps = {
  label: string;
  onPress: () => void;
  paint?: ButtonPaint;
};

export function GameButton({ label, onPress, paint = BLUE_BUTTON }: GameButtonProps) {
  const { colours } = useTheme();
  const buzz = useHaptics();
  const play = useSound();
  const { buttonStyle, faceStyle, press, release } = usePressScale(false);
  const pressIn = () => {
    press();
    buzz(DIALS.pressHaptic);
    play(DIALS.pressSound);
  };
  return (
    <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={release} accessibilityRole="button" accessibilityLabel={label}>
      <MotionView style={[styles.button, buttonStyle]}>
        <View style={[styles.edge, { backgroundColor: colours[paint.edge] }]} />
        <MotionView style={[styles.face, { backgroundColor: colours[paint.face] }, faceStyle]}>
          <Text style={[styles.label, { color: colours[paint.ink] }]}>{label}</Text>
        </MotionView>
      </MotionView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { height: BUTTON_HEIGHT + DIALS.buttonEdge },
  edge: { position: "absolute", left: 0, right: 0, top: DIALS.buttonEdge, height: BUTTON_HEIGHT, borderRadius: RADIUS.md },
  face: { height: BUTTON_HEIGHT, borderRadius: RADIUS.md, alignItems: "center", justifyContent: "center" },
  // White on the blue face is 4.0 to 1, which passes only as large text, as on PrimaryButton
  label: { fontSize: TYPE.heading, fontWeight: "800" },
});
