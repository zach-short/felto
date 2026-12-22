import type { Card } from "@/cards/card";
import type { Seat } from "@/content/schema";

import { gradeStep, type Grade } from "./grade";
import type { Hand } from "./hand";
import { handResult, type HandResult } from "./result";
import { toBigBlinds } from "./table";

export interface ReviewDecision {
  readonly seat: Seat;
  readonly node: string | null;
  readonly grade: Grade;
}

export interface Runout {
  readonly postflop: HandResult["postflop"];
  readonly board: readonly Card[];
  readonly winners: readonly Seat[];
  readonly potBb: number;
  readonly playerNetBb: number;
}

export interface Review {
  readonly scored: boolean;
  readonly decisions: readonly ReviewDecision[];
  readonly runout: Runout;
}

export function reviewHand(hand: Hand): Review | null {
  const result = handResult(hand);
  if (result === null) return null;
  const decisions = hand.steps
    .filter((step) => step.actor === "player")
    .map((step) => ({ seat: step.seat, node: step.node, grade: gradeStep(hand, step) }));
  return { scored: !result.multiway, decisions, runout: runoutOf(hand, result) };
}

function runoutOf(hand: Hand, result: HandResult): Runout {
  return {
    postflop: result.postflop,
    board: result.showdown ? hand.deal.board : [],
    winners: result.winners,
    potBb: toBigBlinds(result.pot),
    playerNetBb: toBigBlinds(result.net[hand.deal.playerSeat]),
  };
}
