import { DIALS } from "@/config/dials";
import { dayKey } from "@/game/day-key";
import type { GtoSessionRecord, GtoWorst, PlayerState } from "@/game/player-state";
import type { Hand } from "@/gto/hand";
import type { GtoAction } from "@/gto/key";
import { act, advance, newHand } from "@/gto/play";
import { reviewHand, type ReviewDecision } from "@/gto/review";

type Placed = { hand: Hand; index: number; decision: ReviewDecision };

const COST_SCALE = 10_000;

export function sessionRecord(hands: readonly Hand[], firstSeed: number, now: Date): GtoSessionRecord {
  const graded = hands.flatMap(placedDecisions).filter((placed) => placed.decision.grade.kind === "graded");
  const mistakes = graded.filter((placed) => labelOf(placed) === "mistake");
  const cost = graded.reduce((sum, placed) => sum + Math.round(costOf(placed) * COST_SCALE), 0);
  return {
    day: dayKey(now),
    firstSeed,
    hands: hands.length,
    decisions: graded.length,
    mistakes: mistakes.length,
    costBb: cost / COST_SCALE,
    worst: worstOf(mistakes),
  };
}

export function addSession(state: PlayerState, record: GtoSessionRecord): PlayerState {
  const sessions = [...state.gto.sessions, record].slice(-DIALS.gtoSessionsKept);
  return { ...state, gto: { ...state.gto, sessions } };
}

export function replayHand(seed: number, actions: readonly GtoAction[]): Hand | null {
  try {
    const hand = actions.reduce((played, action) => advance(act(played, action)), newHand(seed));
    return reviewHand(hand) === null ? null : hand;
  } catch {
    return null;
  }
}

export function playerActions(hand: Hand): GtoAction[] {
  return hand.steps.filter((step) => step.actor === "player").map((step) => step.action);
}

function placedDecisions(hand: Hand): Placed[] {
  const review = reviewHand(hand);
  if (review === null) throw new Error(`hand ${hand.deal.seed} is not finished`);
  return review.decisions.map((decision, index) => ({ hand, index, decision }));
}

function worstOf(mistakes: readonly Placed[]): GtoWorst | null {
  const worst = mistakes.reduce<Placed | null>((top, placed) => (top === null || costOf(placed) > costOf(top) ? placed : top), null);
  if (worst === null) return null;
  return { seed: worst.hand.deal.seed, actions: playerActions(worst.hand), decision: worst.index };
}

function costOf(placed: Placed): number {
  return placed.decision.grade.kind === "graded" ? placed.decision.grade.costBb : 0;
}

function labelOf(placed: Placed): string | null {
  return placed.decision.grade.kind === "graded" ? placed.decision.grade.label : null;
}
