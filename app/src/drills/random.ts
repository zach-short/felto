import { seededRandom } from "@/game/seeded-random";

export type Random = () => number;

export function randomFrom(seed: number): Random {
  return seededRandom(seed);
}

export function randomInt(random: Random, low: number, high: number): number {
  return low + Math.floor(random() * (high - low + 1));
}

export function pickOne<T>(random: Random, items: readonly T[]): T {
  if (items.length === 0) throw new Error("cannot pick from an empty list");
  return items[Math.floor(random() * items.length)];
}

export function shuffleWith<T>(random: Random, items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function pickSome<T>(random: Random, items: readonly T[], count: number): T[] {
  return shuffleWith(random, items).slice(0, count);
}

export function pickWeighted<T>(random: Random, entries: readonly (readonly [T, number])[]): T {
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let left = random() * total;
  for (const [item, weight] of entries) {
    left -= weight;
    if (left < 0) return item;
  }
  return entries[entries.length - 1][0];
}

export function childSeed(random: Random): number {
  return Math.floor(random() * 4_294_967_296);
}

export function firstAccepted<T>(what: string, attempt: () => T | null, limit = 2000): T {
  for (let i = 0; i < limit; i += 1) {
    const found = attempt();
    if (found !== null) return found;
  }
  throw new Error(`no ${what} found in ${limit} attempts`);
}
