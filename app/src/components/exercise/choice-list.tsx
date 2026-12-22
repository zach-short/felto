import { Pressable, StyleSheet, Text, View } from "react-native";

import { DENSITY, type Density } from "@/components/exercise/exercise-layout";
import type { ChoiceMark } from "@/components/exercise/exercise-view-model";
import { DIALS } from "@/config/dials";
import { MotionView } from "@/motion/motion-view";
import { useBounce } from "@/motion/use-bounce";
import { useFlash } from "@/motion/use-flash";
import { useLift } from "@/motion/use-lift";
import { useShake } from "@/motion/use-shake";
import { CHOICE_BORDER, OPACITY, RADIUS, SPACE, TYPE } from "@/theme/tokens";
import { useTheme } from "@/theme/use-theme";

type ChoiceListProps = {
  labels: string[];
  marks: ChoiceMark[];
  selected: boolean[];
  chosenColour: string;
  onChoose: ((index: number) => void) | null;
  density: Density;
};

export function ChoiceList({ labels, marks, selected, chosenColour, onChoose, density }: ChoiceListProps) {
  return (
    <View style={styles.list} accessibilityRole="radiogroup">
      {labels.map((label, index) => (
        <Choice
          key={label}
          label={label}
          mark={marks[index]}
          selected={selected[index]}
          chosenColour={chosenColour}
          onPress={onChoose ? () => onChoose(index) : null}
          padding={DENSITY[density].rowPadding}
        />
      ))}
    </View>
  );
}

type ChoiceProps = {
  label: string;
  mark: ChoiceMark;
  selected: boolean;
  chosenColour: string;
  onPress: (() => void) | null;
  padding: number;
};

function Choice({ label, mark, selected, chosenColour, onPress, padding }: ChoiceProps) {
  const { colours } = useTheme();
  const border = { plain: colours.line, chosen: chosenColour, right: colours.right, wrong: colours.wrong }[mark];
  const fill = { plain: colours.surface, chosen: colours.surface, right: colours.rightSoft, wrong: colours.wrongSoft }[mark];
  const won = mark === "right" && selected;
  const shake = useShake(mark === "wrong");
  const bounce = useBounce(won);
  const flash = useFlash(won);
  const lift = useLift(mark === "chosen");
  return (
    <Pressable
      onPress={onPress ?? undefined}
      disabled={!onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={({ pressed }) => ({ opacity: pressed ? OPACITY.pressed : 1 })}
    >
      <MotionView style={[styles.row, shake]}>
        <MotionView style={bounce}>
          <View style={[styles.edge, { backgroundColor: border }]} />
          <MotionView style={[styles.face, { paddingVertical: padding, borderColor: border, backgroundColor: fill }, lift]}>
            <MotionView pointerEvents="none" style={[styles.flash, { backgroundColor: colours.right }, flash]} />
            <Text style={[styles.label, { color: colours.text }]}>{label}</Text>
          </MotionView>
        </MotionView>
      </MotionView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  list: { gap: SPACE.sm },
  row: { paddingBottom: DIALS.choiceEdge },
  edge: { position: "absolute", left: 0, right: 0, top: DIALS.choiceEdge, bottom: -DIALS.choiceEdge, borderRadius: RADIUS.md },
  face: {
    paddingHorizontal: SPACE.md,
    borderRadius: RADIUS.md,
    borderWidth: CHOICE_BORDER,
    overflow: "hidden",
  },
  flash: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  label: { fontSize: TYPE.body, fontWeight: "700", textAlign: "center" },
});
