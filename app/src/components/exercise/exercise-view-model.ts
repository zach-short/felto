import type { CardCode } from "@/cards/card";
import { categoryName } from "@/cards/describe";
import type { Street } from "@/cards/odds";
import type { Exercise, OddsExercise } from "@/content/schema";

export type CardGroup = { label: string | null; cards: readonly CardCode[] };

export type Fact = { label: string; value: string };

export type ChoiceMark = "plain" | "chosen" | "right" | "wrong";

export type Scene =
  | { kind: "none" }
  | { kind: "cards"; groups: CardGroup[] }
  | { kind: "showdown"; board: CardGroup; players: CardGroup[] }
  | { kind: "facts"; facts: Fact[] };

// A board is five cards. The seven-card hand-name prompts say "two hole cards and five on the
// board", but the data does not mark the split (HANDOFF.md step 17), so the last five are the board.
const BOARD_SIZE = 5;

export function exerciseScene(ex: Exercise): Scene {
  switch (ex.kind) {
    case "concept":
      return { kind: "none" };
    case "hand-name":
      return { kind: "cards", groups: handNameGroups(ex.cards) };
    case "showdown":
      return {
        kind: "showdown",
        board: { label: "The board", cards: ex.board },
        players: ex.players.map((hole, i) => ({ label: `Player ${i + 1}`, cards: hole })),
      };
    case "preflop":
      return { kind: "cards", groups: [{ label: `Your hand, seat ${ex.seat}`, cards: ex.hole }] };
    case "outs":
      return { kind: "cards", groups: [holeGroup(ex.hole), { label: "The board", cards: ex.board }] };
    case "odds":
      return { kind: "facts", facts: oddsFacts(ex) };
  }
}

function holeGroup(cards: readonly CardCode[]): CardGroup {
  return { label: "Your hole cards", cards };
}

function handNameGroups(cards: readonly CardCode[]): CardGroup[] {
  if (cards.length <= BOARD_SIZE) return [{ label: null, cards }];
  const split = cards.length - BOARD_SIZE;
  return [holeGroup(cards.slice(0, split)), { label: "The board", cards: cards.slice(split) }];
}

function oddsFacts(ex: OddsExercise): Fact[] {
  if (ex.ask === "pot-odds") return priceFacts(ex.pot, ex.bet);
  const draw = [{ label: "Outs", value: String(ex.outs) }, cardsSeenFact(ex.street, ex.cardsToCome)];
  return ex.ask === "equity" ? draw : [...priceFacts(ex.pot, ex.bet), ...draw];
}

export function cardsSeenFact(street: Street, cardsToCome: 1 | 2): Fact {
  const value = cardsToCome === 1 ? "1 card" : "2 cards";
  if (cardsToCome === 2) return { label: "Turn and river", value };
  return { label: street === "flop" ? "The turn only" : "The river", value };
}

function priceFacts(pot: number, bet: number): Fact[] {
  return [
    { label: "Pot", value: String(pot) },
    { label: "To call", value: String(bet) },
  ];
}

export function optionLabels(ex: Exercise): string[] {
  switch (ex.kind) {
    case "concept":
      return [...ex.options];
    case "hand-name":
      return ex.options.map(categoryName);
    case "showdown":
      return ex.options.map((winners) => showdownLabel(winners, ex.players.length));
    case "preflop":
      return ex.options.map((action) => (action === "raise" ? "Raise" : "Fold"));
    case "outs":
      return ex.options.map((count) => (count === 1 ? "1 out" : `${count} outs`));
    case "odds":
      return oddsLabels(ex);
  }
}

function oddsLabels(ex: OddsExercise): string[] {
  if (ex.ask === "call") return ex.options.map((choice) => (choice === "call" ? "Call" : "Fold"));
  return ex.options.map((percent) => `${percent}%`);
}

export function showdownLabel(winners: readonly number[], players: number): string {
  const names = winners.map((i) => i + 1);
  if (names.length === 1) return `Player ${names[0]} wins`;
  if (names.length === players) return "Split pot";
  return `Players ${names.slice(0, -1).join(", ")} and ${names[names.length - 1]} split`;
}

export function choiceSelected(count: number, choice: number | null): boolean[] {
  return Array.from({ length: count }, (_, i) => i === choice);
}

export function choiceMarks(
  count: number,
  choice: number | null,
  answer: number,
  checked: boolean,
): ChoiceMark[] {
  return Array.from({ length: count }, (_, i) => {
    if (!checked) return i === choice ? "chosen" : "plain";
    if (i === answer) return "right";
    return i === choice ? "wrong" : "plain";
  });
}

export function answerLabel(ex: Exercise): string {
  return optionLabels(ex)[ex.answer] ?? "";
}
