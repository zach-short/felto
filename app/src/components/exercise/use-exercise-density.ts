import { useState } from "react";
import { useWindowDimensions, type LayoutChangeEvent } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { compactSaving, exerciseDensity, lessonBodySpace, type Arrangement, type Density } from "@/components/exercise/exercise-layout";

export function useExerciseDensity(arrangement: Arrangement, rows: number, blocksAbove: number) {
  const window = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [density, setDensity] = useState<Density>("roomy");
  const onRowsLayout = (event: LayoutChangeEvent) => {
    const { y, height } = event.nativeEvent.layout;
    const saving = compactSaving(rows, blocksAbove, arrangement);
    const next = exerciseDensity(lessonBodySpace(window, insets), y + height, density, saving);
    if (next !== density) setDensity(next);
  };
  return { density, onRowsLayout };
}
