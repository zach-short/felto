import { showdownWinners } from "@/cards/showdown";
import { DIALS } from "@/config/dials";
import type { Seat } from "@/content/schema";

import type { Deal } from "./deal";
import { inPot, liveSeats, wentMultiway, type Hand } from "./hand";
import { bySeat, POSTFLOP_ORDER } from "./table";
import { nextTurn } from "./turn";

const POSTFLOP: "runout" = DIALS.gtoPostflopMode;

export interface HandResult {
  readonly postflop: typeof POSTFLOP;
  readonly live: readonly Seat[];
  readonly showdown: boolean;
  readonly winners: readonly Seat[];
  readonly pot: number;
  readonly won: Readonly<Record<Seat, number>>;
  readonly net: Readonly<Record<Seat, number>>;
  readonly multiway: boolean;
}

export function handResult(hand: Hand): HandResult | null {
  if (nextTurn(hand) !== null) return null;
  const [live, chips] = [liveSeats(hand), inPot(hand)];
  const showdown = live.length > 1;
  const winners = showdown ? showdownSeats(hand.deal, live) : live;
  const pot = Object.values(chips).reduce((sum, put) => sum + put, 0);
  const won = shares(pot, winners);
  const net = bySeat((seat) => won[seat] - chips[seat]);
  return { postflop: POSTFLOP, live, showdown, winners, pot, won, net, multiway: wentMultiway(hand) };
}

function showdownSeats(deal: Deal, live: readonly Seat[]): Seat[] {
  return showdownWinners(deal.board, live.map((seat) => deal.holes[seat])).map((i) => live[i]);
}

function shares(pot: number, winners: readonly Seat[]): Record<Seat, number> {
  const ordered = POSTFLOP_ORDER.filter((seat) => winners.includes(seat));
  const share = Math.floor(pot / ordered.length);
  const odd = pot - share * ordered.length;
  return bySeat((seat) => {
    const place = ordered.indexOf(seat);
    return place < 0 ? 0 : share + (place < odd ? 1 : 0);
  });
}
