import { RANK_CHARS, SUITS, parseCard, sameCard, type Card } from "./card";

export function fullDeck(): Card[] {
  return RANK_CHARS.flatMap((rank) => SUITS.map((suit) => parseCard(`${rank}${suit}`)));
}

export function unseenCards(known: readonly Card[]): Card[] {
  return fullDeck().filter((card) => !known.some((seen) => sameCard(seen, card)));
}
