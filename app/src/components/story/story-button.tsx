import { Button, Host } from "@expo/ui";
import { useRouter } from "expo-router";
import { StyleSheet } from "react-native";

import type { PathUnit } from "@/components/path/path-view-model";
import { storyButtonLabel } from "@/components/story/story-copy";
import { SPACE } from "@/theme/tokens";

type StoryButtonProps = {
  unit: Pick<PathUnit, "id" | "title">;
};

export function StoryButton({ unit }: StoryButtonProps) {
  const router = useRouter();
  const open = () => router.push({ pathname: "/story/[unit]", params: { unit: unit.id } });
  return (
    <Host matchContents style={styles.host}>
      <Button label={storyButtonLabel(unit.title)} variant="outlined" onPress={open} />
    </Host>
  );
}

const styles = StyleSheet.create({
  host: { alignSelf: "flex-start", marginTop: SPACE.sm },
});
