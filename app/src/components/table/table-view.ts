import type { Pose } from "@/art/names";
import type { Card } from "@/cards/card";
import type { Seat } from "@/content/schema";
import { inPot, liveSeats, type Hand } from "@/gto/hand";
import { handResult, type HandResult } from "@/gto/result";
import { STACK } from "@/gto/table";
import { nextTurn, type Turn } from "@/gto/turn";

import { occupantAt, PLACES, seatAt, type Occupant, type Place } from "./seat-places";

export interface SeatView {
  readonly place: Place;
  readonly seat: Seat;
  readonly occupant: Occupant | null;
  readonly stack: number;
  readonly bet: number;
  readonly folded: boolean;
  readonly toAct: boolean;
  readonly button: boolean;
  readonly cards: readonly Card[] | null;
  readonly net: number | null;
}

export interface TableView {
  readonly seats: readonly SeatView[];
  readonly pot: number;
  readonly board: readonly Card[];
  readonly turn: Turn | null;
  readonly result: HandResult | null;
}

export function tableView(hand: Hand): TableView {
  const turn = nextTurn(hand);
  const result = handResult(hand);
  const chips = inPot(hand);
  const pot = Object.values(chips).reduce((sum, put) => sum + put, 0);
  const seats = PLACES.map((place) => seatView(hand, place, turn, result));
  const board = result?.showdown ? hand.deal.board : [];
  return { seats, pot, board, turn: turn?.actor === "player" ? turn : null, result };
}

function seatView(hand: Hand, place: Place, turn: Turn | null, result: HandResult | null): SeatView {
  const seat = seatAt(place, hand.deal.playerSeat);
  const put = inPot(hand)[seat];
  const folded = !liveSeats(hand).includes(seat);
  const shown = place === 0 || (result !== null && result.showdown && !folded);
  return {
    place, seat, occupant: occupantAt(place), stack: STACK - put + (result?.won[seat] ?? 0),
    bet: result === null ? put : 0, folded, toAct: turn?.seat === seat, button: seat === "BTN",
    cards: shown ? hand.deal.holes[seat] : null, net: result === null ? null : result.net[seat],
  };
}

export function castPose(folded: boolean, playerNet: number | null): Pose {
  if (playerNet !== null) return playerNet > 0 ? "cheer" : playerNet < 0 ? "sad" : "smug";
  return folded ? "sleep" : "happy";
}
