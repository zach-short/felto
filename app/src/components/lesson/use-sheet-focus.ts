import { useEffect, useRef, type ComponentRef } from "react";
import { AccessibilityInfo, type Text } from "react-native";

export function useSheetFocus(shown: boolean) {
  const heading = useRef<ComponentRef<typeof Text>>(null);
  useEffect(() => {
    if (shown && heading.current) AccessibilityInfo.sendAccessibilityEvent(heading.current, "focus");
  }, [shown]);
  return heading;
}
