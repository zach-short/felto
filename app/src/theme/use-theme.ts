import { useColorScheme } from "react-native";

import { COLOURS, type Scheme } from "@/theme/tokens";

export function useTheme() {
  const scheme: Scheme = useColorScheme() === "dark" ? "dark" : "light";
  return { scheme, colours: COLOURS[scheme] };
}
