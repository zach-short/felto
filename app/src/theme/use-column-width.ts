import { useWindowDimensions } from "react-native";

import { DIALS } from "@/config/dials";
import { SPACE } from "@/theme/tokens";

export function useColumnWidth(): number {
  const { width } = useWindowDimensions();
  return Math.min(width - SPACE.md * 2, DIALS.columnMaxWidth);
}
