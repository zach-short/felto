export function devSeed(value: string | undefined): number | null {
  if (!__DEV__ || value === undefined) return null;
  const seed = Number(value);
  return Number.isInteger(seed) && seed >= 0 ? seed : null;
}

export function devPlay(value: string | undefined): string | null {
  if (!__DEV__ || value === undefined) return null;
  return /^[rw]+$/.test(value) ? value : null;
}
