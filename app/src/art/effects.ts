export type EffectName = "burst" | "confetti" | "sparkle_shower" | "gem_fly_up" | "chip_fly_up" | "flame_flicker";

export const EFFECT_LOOPS: Record<EffectName, boolean> = {
  burst: false,
  confetti: false,
  sparkle_shower: false,
  gem_fly_up: false,
  chip_fly_up: false,
  flame_flicker: true,
};

export const EFFECT_NAMES = Object.keys(EFFECT_LOOPS) as EffectName[];

export type EffectMode = "play" | "still" | "none";

export function effectMode(loop: boolean, motionAllowed: boolean, failed: boolean): EffectMode {
  if (failed) return "none";
  if (motionAllowed) return "play";
  return loop ? "still" : "none";
}

export function effectHeight(width: number, box: { w: number; h: number }): number {
  return (width * box.h) / box.w;
}
