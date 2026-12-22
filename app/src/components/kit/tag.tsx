import { StyleSheet, Text, View } from "react-native";

import { KIT, SPACE, TAG_PAINT, TYPE, type Tone } from "@/theme/tokens";
import { useTheme } from "@/theme/use-theme";

type TagProps = {
  label: string;
  tone?: Tone;
};

export function Tag({ label, tone = "gold" }: TagProps) {
  const { colours } = useTheme();
  const paint = TAG_PAINT[tone];
  return (
    <View style={[styles.tag, { backgroundColor: colours[paint.face] }]}>
      <Text style={[styles.label, { color: colours[paint.ink] }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: { alignSelf: "flex-start", borderRadius: KIT.pillRadius, paddingHorizontal: SPACE.sm, paddingVertical: SPACE.xs },
  label: { fontSize: TYPE.caption, fontWeight: "800" },
});
