import { Pressable, StyleSheet } from "react-native";

import { MotionView } from "@/motion/motion-view";
import { useFadeIn } from "@/motion/use-fade-in";
import { useTheme } from "@/theme/use-theme";

export function Scrim({ onPress }: { onPress?: () => void }) {
  const { colours } = useTheme();
  const fade = useFadeIn();
  return (
    <MotionView style={[StyleSheet.absoluteFill, { backgroundColor: colours.scrim }, fade]}>
      <Pressable
        onPress={onPress}
        disabled={!onPress}
        accessible={false}
        importantForAccessibility="no"
        accessibilityElementsHidden
        style={StyleSheet.absoluteFill}
      />
    </MotionView>
  );
}
