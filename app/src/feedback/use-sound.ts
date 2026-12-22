import type { Effect } from "@/art/sounds";
import { playEffect } from "@/feedback/effects";
import { playThrough } from "@/feedback/sound-switch";
import { usePlayer } from "@/storage/use-player";

export function useSound(): (effect: Effect) => void {
  const { state } = usePlayer();
  const { sound } = state.settings;
  return (effect) => playThrough(effect, sound, playEffect);
}
