import { useRef, useState, type ComponentRef } from "react";
import type { View } from "react-native";

import type { Rect } from "@/components/kit/anchor-place";

export function useLayerFrame() {
  const ref = useRef<ComponentRef<typeof View>>(null);
  const [frame, setFrame] = useState<Rect | null>(null);
  const onLayout = () => {
    ref.current?.measureInWindow((x, y, width, height) => setFrame({ x, y, width, height }));
  };
  return { ref, frame, onLayout };
}
