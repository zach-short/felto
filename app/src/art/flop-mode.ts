const FLOP_ARTBOARD = { width: 600, height: 520 } as const;

export type FlopMode = "rive" | "static";

export function flopMode(motionAllowed: boolean, failed: boolean): FlopMode {
  return motionAllowed && !failed ? "rive" : "static";
}

export function flopHeight(width: number): number {
  return (width * FLOP_ARTBOARD.height) / FLOP_ARTBOARD.width;
}
