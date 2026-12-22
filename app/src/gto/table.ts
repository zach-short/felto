import { DIALS } from "@/config/dials";
import { OPEN_SEATS, type Seat } from "@/content/schema";

export const TABLE_SEATS: readonly Seat[] = [...OPEN_SEATS, "BB"];
export const POSTFLOP_ORDER: readonly Seat[] = ["SB", "BB", "UTG", "HJ", "CO", "BTN"];

export const CHIPS_PER_BB = 10;
export const STACK = DIALS.stackBigBlinds * CHIPS_PER_BB;
export const BLINDS: Readonly<Record<Seat, number>> = { UTG: 0, HJ: 0, CO: 0, BTN: 0, SB: 5, BB: 10 };

export function toChips(bigBlinds: number): number {
  return Math.round(bigBlinds * CHIPS_PER_BB);
}

export function toBigBlinds(chips: number): number {
  return chips / CHIPS_PER_BB;
}

export function bySeat<T>(value: (seat: Seat) => T): Record<Seat, T> {
  return { UTG: value("UTG"), HJ: value("HJ"), CO: value("CO"), BTN: value("BTN"), SB: value("SB"), BB: value("BB") };
}
