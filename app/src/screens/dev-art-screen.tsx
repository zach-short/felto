import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button, Host } from "@expo/ui";
import { useLocalSearchParams } from "expo-router";

import { Art } from "@/art/art";
import { Celebration } from "@/art/celebration";
import { CELEBRATION_NAMES, type CelebrationName } from "@/art/celebrations";
import { Effect } from "@/art/effect";
import { EFFECT_NAMES, type EffectName } from "@/art/effects";
import { FlopRive } from "@/art/flop-rive";
import { GameButton, QUIET_BUTTON } from "@/components/kit/game-button";
import { Screen } from "@/components/screen";
import { StatBar } from "@/components/stat-bar";
import { ART_SCALE, RADIUS, SPACE, TYPE } from "@/theme/tokens";
import { useColumnWidth } from "@/theme/use-column-width";
import { useTheme } from "@/theme/use-theme";

const EFFECT_COLUMNS = 3;

export function DevArtScreen() {
  const { colours } = useTheme();
  const column = useColumnWidth();
  const [perfect, setPerfect] = useState(false);
  const { loop } = useLocalSearchParams<{ loop?: string }>();
  const [loopAll, setLoopAll] = useState(loop === "1");
  const cell = (column - SPACE.sm * (EFFECT_COLUMNS - 1)) / EFFECT_COLUMNS;
  return (
    <Screen>
      <Text style={[styles.title, { color: colours.text }]}>Art check</Text>
      <View style={styles.grid}>
        {EFFECT_NAMES.map((name) => (
          <EffectCell key={name} name={name} width={cell} loop={loopAll ? true : undefined} />
        ))}
      </View>
      <Host matchContents style={styles.button}>
        <Button label={loopAll ? "Effects: each once" : "Effects: loop all"} onPress={() => setLoopAll(!loopAll)} />
      </Host>
      <StatBar values={SAMPLE_STATS} />
      <View style={styles.row}>
        <Art name="card_A_spades" width={column * ART_SCALE.card} />
        <Art name="card_10_hearts" width={column * ART_SCALE.card} />
      </View>
      <View style={styles.row}>
        <Art name="node_current_base" width={column * ART_SCALE.node} />
        <Art name="gem" width={column * ART_SCALE.icon} />
      </View>
      <View style={styles.row}>
        <Art name="fish_happy" width={column * ART_SCALE.mascot} />
      </View>
      <FlopRive perfect={perfect} width={column * ART_SCALE.finishMascot} />
      <Host matchContents style={styles.button}>
        <Button label={perfect ? "Flop: rest" : "Flop: swim"} onPress={() => setPerfect(!perfect)} />
      </Host>
      <Host matchContents style={styles.button}>
        <Button label="Native button" onPress={() => undefined} />
      </Host>
      <Text style={[styles.heading, { color: colours.text }]}>Celebrations</Text>
      {CELEBRATION_NAMES.map((name) => (
        <CelebrationCell key={name} name={name} width={column} />
      ))}
    </Screen>
  );
}

function CelebrationCell({ name, width }: { name: CelebrationName; width: number }) {
  const { colours } = useTheme();
  const [plays, setPlays] = useState(0);
  return (
    <View style={[styles.cell, styles.celebration, { width, backgroundColor: colours.surface }]}>
      <Celebration key={plays} name={name} width={width} />
      <Text style={[styles.caption, { color: colours.textMuted }]}>{name}</Text>
      <View style={styles.replayWide}>
        <GameButton label="Replay" paint={QUIET_BUTTON} onPress={() => setPlays(plays + 1)} />
      </View>
    </View>
  );
}

function EffectCell({ name, width, loop }: { name: EffectName; width: number; loop?: boolean }) {
  const { colours } = useTheme();
  const [plays, setPlays] = useState(0);
  return (
    <View style={[styles.cell, { width, backgroundColor: colours.surface }]}>
      <Effect key={`${plays}:${String(loop)}`} name={name} width={width} loop={loop} />
      <Text style={[styles.caption, { color: colours.textMuted }]}>{name}</Text>
      <Host matchContents style={styles.replay}>
        <Button label="Replay" onPress={() => setPlays(plays + 1)} />
      </Host>
    </View>
  );
}

const SAMPLE_STATS = { streak: 12, xp: 1450, lives: 5, gems: 40, freezes: 2 };

const styles = StyleSheet.create({
  title: { fontSize: TYPE.title, fontWeight: "700", marginBottom: SPACE.md },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm, marginBottom: SPACE.md },
  cell: { borderRadius: RADIUS.md, alignItems: "center", paddingBottom: SPACE.sm },
  caption: { fontSize: TYPE.caption, marginVertical: SPACE.xs },
  replay: { alignSelf: "center" },
  heading: { fontSize: TYPE.heading, fontWeight: "700", marginTop: SPACE.lg, marginBottom: SPACE.sm },
  celebration: { marginBottom: SPACE.md },
  replayWide: { alignSelf: "stretch", paddingHorizontal: SPACE.md },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACE.md,
    marginBottom: SPACE.lg,
  },
  button: { alignSelf: "center" },
});
