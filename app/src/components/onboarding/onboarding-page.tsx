import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

import { LessonFrame } from "@/components/lesson/lesson-frame";
import { SPACE, TYPE } from "@/theme/tokens";
import { useTheme } from "@/theme/use-theme";

type OnboardingPageProps = {
  art?: ReactNode;
  title: string;
  line: string;
  bottom: ReactNode;
  children?: ReactNode;
};

export function OnboardingPage({ art, title, line, bottom, children }: OnboardingPageProps) {
  const { colours } = useTheme();
  return (
    <LessonFrame bottom={bottom}>
      <View style={styles.page}>
        {art}
        <Text style={[styles.title, { color: colours.text }]} accessibilityRole="header">{title}</Text>
        <Text style={[styles.line, { color: colours.textMuted }]}>{line}</Text>
        {children}
      </View>
    </LessonFrame>
  );
}

const styles = StyleSheet.create({
  page: { alignItems: "center", gap: SPACE.md, paddingTop: SPACE.lg },
  title: { fontSize: TYPE.title, fontWeight: "800", textAlign: "center" },
  line: { fontSize: TYPE.body, fontWeight: "600", textAlign: "center" },
});
