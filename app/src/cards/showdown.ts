import { hasDuplicate, type Card } from "./card";
import { evaluate, type HandValue } from "./evaluate";

export function showdownValues(board: readonly Card[], holes: readonly (readonly Card[])[]): HandValue[] {
  if (hasDuplicate([...board, ...holes.flat()])) {
    throw new Error("a showdown deals the same card twice");
  }
  return holes.map((hole) => evaluate([...hole, ...board]));
}

export function showdownWinners(board: readonly Card[], holes: readonly (readonly Card[])[]): number[] {
  const values = showdownValues(board, holes);
  const best = Math.max(...values.map((value) => value.score));
  return values.flatMap((value, index) => (value.score === best ? [index] : []));
}
