import type { Effect } from "@/art/sounds";
import { safely } from "@/feedback/safely";
import { shouldBuzz } from "@/feedback/should-buzz";

export type MomentDevices<Touch> = {
  sound: boolean;
  haptics: boolean;
  play: (effect: Effect) => void;
  buzz: (touch: Touch) => Promise<unknown>;
};

// D15: the Sound setting turns the effects off. GF-3: the Haptics setting turns the buzz off;
// before stored version 3 the buzz followed the phone's own setting only (BD-19). Neither may
// throw into the session that called it.
export function feedbackMoment<Touch>(effect: Effect, touch: Touch, devices: MomentDevices<Touch>): () => void {
  return () => {
    if (devices.sound) safely(() => devices.play(effect));
    if (shouldBuzz(devices.haptics)) safely(() => devices.buzz(touch));
  };
}

export function prepareSound(sound: boolean, load: () => void): void {
  if (sound) safely(load);
}
