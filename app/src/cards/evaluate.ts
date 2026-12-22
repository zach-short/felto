import { hasDuplicate, type Card, type RankValue } from "./card";

export type HandCategory =
  | "high-card"
  | "one-pair"
  | "two-pair"
  | "three-of-a-kind"
  | "straight"
  | "flush"
  | "full-house"
  | "four-of-a-kind"
  | "straight-flush"
  | "royal-flush";

export const CATEGORIES: readonly HandCategory[] = [
  "high-card", "one-pair", "two-pair", "three-of-a-kind", "straight",
  "flush", "full-house", "four-of-a-kind", "straight-flush", "royal-flush",
];

export interface HandValue {
  readonly category: HandCategory;
  readonly ranks: readonly RankValue[];
  readonly score: number;
  readonly cards: readonly Card[];
}

interface RankGroup {
  readonly rank: RankValue;
  readonly count: number;
}

export function categoryRank(category: HandCategory): number {
  return CATEGORIES.indexOf(category);
}

function scoreOf(category: HandCategory, ranks: readonly RankValue[]): number {
  let score = categoryRank(category);
  for (let i = 0; i < 5; i += 1) score = score * 15 + (ranks[i] ?? 0);
  return score;
}

function rankGroups(cards: readonly Card[]): RankGroup[] {
  const counts = new Map<RankValue, number>();
  for (const card of cards) counts.set(card.rank, (counts.get(card.rank) ?? 0) + 1);
  return [...counts]
    .map(([rank, count]) => ({ rank, count }))
    .sort((a, b) => b.count - a.count || b.rank - a.rank);
}

function straightHigh(groups: readonly RankGroup[]): RankValue | 0 {
  if (groups.length !== 5) return 0;
  const top = groups[0].rank;
  if (top - groups[4].rank === 4) return top;
  const isWheel = top === 14 && groups[1].rank === 5 && groups[4].rank === 2;
  return isWheel ? 5 : 0;
}

function classify(groups: readonly RankGroup[], flush: boolean, high: RankValue | 0): HandCategory {
  if (flush && high) return high === 14 ? "royal-flush" : "straight-flush";
  if (groups[0].count === 4) return "four-of-a-kind";
  if (groups[0].count === 3 && groups[1].count === 2) return "full-house";
  if (flush) return "flush";
  if (high) return "straight";
  if (groups[0].count === 3) return "three-of-a-kind";
  if (groups[0].count === 2 && groups[1].count === 2) return "two-pair";
  if (groups[0].count === 2) return "one-pair";
  return "high-card";
}

function evaluateFive(cards: readonly Card[]): HandValue {
  const groups = rankGroups(cards);
  const flush = cards.every((card) => card.suit === cards[0].suit);
  const high = straightHigh(groups);
  const category = classify(groups, flush, high);
  const ranks: RankValue[] = high ? [high] : groups.map((group) => group.rank);
  return { category, ranks, score: scoreOf(category, ranks), cards };
}

function fiveCardSubsets(cards: readonly Card[]): Card[][] {
  const subsets: Card[][] = [];
  const pick = (start: number, chosen: Card[]): void => {
    if (chosen.length === 5) {
      subsets.push(chosen);
      return;
    }
    for (let i = start; i <= cards.length - (5 - chosen.length); i += 1) {
      pick(i + 1, [...chosen, cards[i]]);
    }
  };
  pick(0, []);
  return subsets;
}

export function evaluate(cards: readonly Card[]): HandValue {
  if (cards.length < 5 || cards.length > 7) {
    throw new Error(`a hand is five to seven cards, not ${cards.length}`);
  }
  if (hasDuplicate(cards)) throw new Error("a hand holds the same card twice");
  return fiveCardSubsets(cards)
    .map(evaluateFive)
    .reduce((best, value) => (value.score > best.score ? value : best));
}

export function compareHands(a: HandValue, b: HandValue): number {
  return Math.sign(a.score - b.score);
}
