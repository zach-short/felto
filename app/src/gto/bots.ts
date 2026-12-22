import { handClass, type HandClass } from "@/cards/hand-class";
import { DIALS } from "@/config/dials";
import { OPENING_CHART } from "@/content/catalog";
import { pickWeighted, randomFrom, type Random } from "@/drills/random";

import type { Hand } from "./hand";
import { gtoKey, type GtoAction } from "./key";
import type { Turn } from "./turn";

export type BotMixMode = "sample" | "top";

export function botAction(hand: Hand, turn: Turn, mode: BotMixMode = DIALS.gtoBotMixMode): GtoAction {
  const held = handClass(hand.deal.holes[turn.seat]);
  if (turn.node === null) return chartAnswer(held);
  const row = keyRow(turn.node, held);
  const actions = turn.options.map((option) => option.action);
  return mode === "top" ? topAction(actions, row) : sampleAction(actions, row, botRandom(hand));
}

export function keyRow(id: string, held: HandClass): readonly number[] {
  const key = gtoKey();
  const node = key.nodes.get(id);
  if (node === undefined) throw new Error(`a bot looked for ${id}, which is not a node of the key`);
  return node.strategy[key.hands.indexOf(held)];
}

export function sampleAction(actions: readonly GtoAction[], row: readonly number[], random: Random): GtoAction {
  const weighted = actions.map((action, i) => [action, row[i]] as const).filter(([, frequency]) => frequency > 0);
  return pickWeighted(random, weighted);
}

export function topAction(actions: readonly GtoAction[], row: readonly number[]): GtoAction {
  const best = row.reduce((top, frequency, i) => (frequency > row[top] ? i : top), 0);
  return actions[best];
}

export function chartAnswer(held: HandClass): GtoAction {
  return OPENING_CHART.UTG.includes(held) ? "call" : "fold";
}

function botRandom(hand: Hand): Random {
  return randomFrom((hand.deal.botSeed + Math.imul(hand.steps.length + 1, 0x9e3779b9)) >>> 0);
}
