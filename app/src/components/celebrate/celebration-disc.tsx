import { View } from "react-native";

import { Celebration } from "@/art/celebration";
import type { CelebrationName } from "@/art/celebrations";

type CelebrationDiscProps = { name: CelebrationName; size: number };

export function CelebrationDisc({ name, size }: CelebrationDiscProps) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, overflow: "hidden", pointerEvents: "none" }}>
      <Celebration name={name} width={size} />
    </View>
  );
}
