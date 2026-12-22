export type StarPlace = { x: number; y: number; size: number; delayMs: number };

const GOLDEN = 0.6180339887;
const SMALL_SHARE = 0.6;

export function twinklePlaces(count: number, box: { width: number; height: number }, largest: number, periodMs: number): StarPlace[] {
  return Array.from({ length: count }, (_, i) => {
    const size = i % 2 === 0 ? largest : largest * SMALL_SHARE;
    const across = (0.5 + i * GOLDEN) % 1;
    const down = (i + 0.5) / count;
    return {
      x: across * Math.max(0, box.width - size),
      y: down * Math.max(0, box.height - size),
      size,
      delayMs: (i / count) * periodMs,
    };
  });
}

export function burstAngles(count: number): number[] {
  return Array.from({ length: count }, (_, i) => (i * 2 * Math.PI) / count);
}
