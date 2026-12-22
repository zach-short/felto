import * as Haptics from "expo-haptics";

import { safely } from "@/feedback/safely";
import { shouldBuzz } from "@/feedback/should-buzz";

const { Light, Medium, Rigid } = Haptics.ImpactFeedbackStyle;
const { Success } = Haptics.NotificationFeedbackType;

const TOUCHES = {
  selection: () => safely(Haptics.selectionAsync),
  lightImpact: () => safely(() => Haptics.impactAsync(Light)),
  mediumImpact: () => safely(() => Haptics.impactAsync(Medium)),
  success: () => safely(() => Haptics.notificationAsync(Success)),
  rigid: () => safely(() => Haptics.impactAsync(Rigid)),
} satisfies Record<string, () => void>;

export type Touch = keyof typeof TOUCHES;

export function buzz(touch: Touch, setting: boolean): void {
  if (shouldBuzz(setting)) TOUCHES[touch]();
}
