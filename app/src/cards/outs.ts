import { hasDuplicate, type Card } from "./card";
import { unseenCards } from "./deck";
import { categoryRank, evaluate, type HandCategory } from "./evaluate";

export function makesTarget(cards: readonly Card[], target: HandCategory): boolean {
  return categoryRank(evaluate(cards).category) >= categoryRank(target);
}

export function outsTo(hole: readonly Card[], board: readonly Card[], target: HandCategory): Card[] {
  if (hole.length !== 2) throw new Error(`a player holds two hole cards, not ${hole.length}`);
  if (board.length !== 3 && board.length !== 4) {
    throw new Error(`outs are counted on the flop or the turn, not on a board of ${board.length}`);
  }
  const known = [...hole, ...board];
  if (hasDuplicate(known)) throw new Error("the hole cards and the board share a card");
  return unseenCards(known).filter((card) => makesTarget([...known, card], target));
}
