import { useRef, type ComponentRef } from "react";
import type { View } from "react-native";

import type { Rect } from "@/components/kit/anchor-place";

export function useAnchor() {
  const ref = useRef<ComponentRef<typeof View>>(null);
  const measure = (then: (target: Rect) => void) => {
    ref.current?.measureInWindow((x, y, width, height) => then({ x, y, width, height }));
  };
  return { ref, measure };
}
