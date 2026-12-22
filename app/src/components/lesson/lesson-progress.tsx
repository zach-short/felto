import { StyleSheet, View } from "react-native";

import { MotionView } from "@/motion/motion-view";
import { useFill } from "@/motion/use-fill";
import { PROGRESS_HEIGHT } from "@/theme/tokens";

type LessonProgressProps = {
  done: number;
  colour: string;
  trackColour: string;
};

export function LessonProgress({ done, colour, trackColour }: LessonProgressProps) {
  const fill = useFill(done);
  return (
    <View
      style={[styles.track, { backgroundColor: trackColour }]}
      accessible
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(done * 100) }}
    >
      <MotionView style={[styles.fill, { backgroundColor: colour }, fill]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flex: 1, height: PROGRESS_HEIGHT, borderRadius: PROGRESS_HEIGHT / 2, overflow: "hidden" },
  fill: { height: PROGRESS_HEIGHT, borderRadius: PROGRESS_HEIGHT / 2 },
});
