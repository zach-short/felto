import type { Seat } from "@/content/schema";

import type { Deal } from "./deal";
import type { GtoAction } from "./key";
import { BLINDS, TABLE_SEATS } from "./table";

export type Actor = "player" | "bot" | "rule";

export interface Step {
  readonly seat: Seat;
  readonly action: GtoAction;
  readonly total: number;
  readonly node: string | null;
  readonly actor: Actor;
}

export interface Hand {
  readonly deal: Deal;
  readonly steps: readonly Step[];
}

export function startHand(deal: Deal): Hand {
  return { deal, steps: [] };
}

export function inPot(hand: Hand): Record<Seat, number> {
  const chips = { ...BLINDS };
  for (const step of hand.steps) chips[step.seat] = step.total;
  return chips;
}

export function topBet(hand: Hand): number {
  return Math.max(...Object.values(inPot(hand)));
}

export function liveSeats(hand: Hand): Seat[] {
  const out = new Set(hand.steps.filter((step) => step.action === "fold").map((step) => step.seat));
  return TABLE_SEATS.filter((seat) => !out.has(seat));
}

export function openerSeat(hand: Hand): Seat | undefined {
  return hand.steps.find((step) => step.action === "open")?.seat;
}

export function defenderIndex(hand: Hand): number {
  return hand.steps.findIndex((step) => step.node !== null && (step.action === "call" || step.action === "3bet"));
}

export function wentMultiway(hand: Hand): boolean {
  return hand.steps.some((step) => step.actor === "player" && step.node === null && step.action !== "fold");
}
