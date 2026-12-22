import { StyleSheet, Text, View } from "react-native";

import { CardArt } from "@/art/card-art";
import type { CardGroup } from "@/components/exercise/exercise-view-model";
import { ART_SCALE, CARD_GAP, SPACE, TYPE } from "@/theme/tokens";
import { useColumnWidth } from "@/theme/use-column-width";
import { useTheme } from "@/theme/use-theme";

type CardRowProps = {
  group: CardGroup;
  width: number;
  column?: number;
};

export function CardRow({ group, width, column }: CardRowProps) {
  const { colours } = useTheme();
  const screenColumn = useColumnWidth();
  const count = Math.max(group.cards.length, 1);
  const cardWidth = Math.min((column ?? screenColumn) * ART_SCALE.lessonCard, (width - CARD_GAP * (count - 1)) / count);
  return (
    <View style={[styles.group, { width }]}>
      {group.label ? <Text style={[styles.label, { color: colours.textMuted }]}>{group.label}</Text> : null}
      <View style={styles.row} accessible accessibilityLabel={`${group.label ?? "Cards"}: ${group.cards.join(" ")}`}>
        {group.cards.map((card) => (
          <CardArt key={card} card={card} width={cardWidth} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  group: { alignItems: "center", gap: SPACE.xs },
  label: { fontSize: TYPE.caption, fontWeight: "700" },
  row: { flexDirection: "row", gap: CARD_GAP, justifyContent: "center" },
});
