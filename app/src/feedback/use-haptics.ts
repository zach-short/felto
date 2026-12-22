import type { Touch } from "@/feedback/haptics";
import { buzz } from "@/feedback/haptics";
import { usePlayer } from "@/storage/use-player";

export function useHaptics(): (touch: Touch) => void {
  const { state } = usePlayer();
  const { haptics } = state.settings;
  return (touch) => buzz(touch, haptics);
}
