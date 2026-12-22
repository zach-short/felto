import type { Card } from "@/cards/card";
import { fullDeck } from "@/cards/deck";
import type { Seat } from "@/content/schema";
import { childSeed, pickOne, randomFrom, shuffleWith } from "@/drills/random";

import { bySeat, TABLE_SEATS } from "./table";

export type Hole = readonly [Card, Card];

export interface Deal {
  readonly seed: number;
  readonly playerSeat: Seat;
  readonly holes: Readonly<Record<Seat, Hole>>;
  readonly board: readonly Card[];
  readonly botSeed: number;
}

export function dealHand(seed: number): Deal {
  const random = randomFrom(seed);
  const playerSeat = pickOne(random, TABLE_SEATS);
  const deck = shuffleWith(random, fullDeck());
  const holes = bySeat((seat): Hole => {
    const i = TABLE_SEATS.indexOf(seat);
    return [deck[2 * i], deck[2 * i + 1]];
  });
  return { seed, playerSeat, holes, board: deck.slice(12, 17), botSeed: childSeed(random) };
}
