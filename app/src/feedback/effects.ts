import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from "expo-audio";

import { SOUND_SOURCES, type Effect } from "@/art/sounds";
import { quietly } from "@/feedback/safely";

export type { Effect } from "@/art/sounds";

let players: Record<Effect, AudioPlayer> | null = null;

export function loadEffects(): Record<Effect, AudioPlayer> {
  if (players) return players;
  quietly(setAudioModeAsync({ playsInSilentMode: false, interruptionMode: "mixWithOthers" }));
  const made = {} as Record<Effect, AudioPlayer>;
  for (const effect of Object.keys(SOUND_SOURCES) as Effect[]) made[effect] = createAudioPlayer(SOUND_SOURCES[effect]);
  players = made;
  return made;
}

export function stopEffects(): void {
  if (!players) return;
  for (const player of Object.values(players)) player.pause();
}

export function playEffect(effect: Effect): void {
  const player = loadEffects()[effect];
  quietly(player.seekTo(0));
  player.play();
}
