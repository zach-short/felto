import { Pressable, StyleSheet, Text, View } from "react-native";

import { tailPlace, type TailSide } from "@/components/kit/tail-place";
import { lineLength, parseLine, plainLine, typedParts } from "@/components/kit/typing-steps";
import { useTyping } from "@/components/kit/use-typing";
import { KIT, LINE_HEIGHT, RADIUS, SPACE, TYPE } from "@/theme/tokens";
import { useTheme } from "@/theme/use-theme";

type BubbleProps = {
  line: string;
  tail?: TailSide;
  onTalking?: (talking: boolean) => void;
};

export function Bubble(props: BubbleProps) {
  return <BubbleBody key={props.line} {...props} />;
}

function BubbleBody({ line, tail = "left", onTalking }: BubbleProps) {
  const { colours } = useTheme();
  const parts = parseLine(line);
  const { count, finish } = useTyping(lineLength(parts), onTalking);
  const outline = { backgroundColor: colours.surface, borderColor: colours.line };
  return (
    <Pressable onPress={finish} accessible accessibilityRole="text" accessibilityLabel={plainLine(parts)} style={[styles.bubble, outline]}>
      <Text style={[styles.text, { color: colours.text }]}>
        {typedParts(parts, count).map((part, i) => (
          <Text key={i} style={[part.key && styles.key, { color: part.shown ? (part.key ? colours.bubbleKey : colours.text) : "transparent" }]}>
            {part.text}
          </Text>
        ))}
      </Text>
      <View style={[styles.tail, tailPlace(tail, KIT.tail, KIT.border), outline]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bubble: { borderWidth: KIT.border, borderRadius: RADIUS.md, paddingHorizontal: SPACE.md, paddingVertical: SPACE.sm },
  text: { fontSize: TYPE.body, lineHeight: LINE_HEIGHT.body, fontWeight: "600" },
  key: { fontWeight: "800" },
  tail: { position: "absolute", width: KIT.tail, height: KIT.tail, transform: [{ rotate: "45deg" }] },
});
