import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text } from "react-native";

import { Screen } from "@/components/screen";
import { FIXTURE_NAMES } from "@/game/fixtures";
import { useLoadFixture } from "@/screens/use-load-fixture";
import { SPACE, TYPE } from "@/theme/tokens";
import { useTheme } from "@/theme/use-theme";

export function DevFixtureScreen() {
  const { colours } = useTheme();
  const { name } = useLocalSearchParams<{ name: string }>();
  const load = useLoadFixture(name);
  return (
    <Screen>
      <Text style={[styles.text, { color: colours.text }]}>{MESSAGES[load](name ?? "")}</Text>
    </Screen>
  );
}

const MESSAGES = {
  loading: (name: string) => `Loading the fixture "${name}"...`,
  unknown: (name: string) => `No fixture is named "${name}". Fixtures: ${FIXTURE_NAMES.join(", ")}.`,
  unavailable: () => "Fixtures load only in a development build.",
} as const;

const styles = StyleSheet.create({
  text: { fontSize: TYPE.body, padding: SPACE.md },
});
