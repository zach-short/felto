import { categoryName } from "@/cards/describe";
import { optionLabels } from "@/components/exercise/exercise-view-model";
import type { Exercise, OddsExercise } from "@/content/schema";
import { seatPlace } from "@/drills/words";

const TERM_WORDS = 3;

const CALLED = /\bcalled (?:the |an? )?([^.,;:?!"()]+)/i;
const DEFINED = [/\bTo (\w+) is to\b/, /(?:^|\. )An? (\w+) is an? /];

const CARDS_TO_COME: Readonly<Record<"equity" | "call", Readonly<Record<string, string>>>> = {
  equity: { "turn-1": "on the river", "flop-1": "on the turn alone", "flop-2": "by the river" },
  call: { "turn-1": "only the river", "flop-1": "does not put you all in", "flop-2": "puts you all in" },
};

// The kit's bubble marks a key word with asterisks and has no way to escape one
// (kit/typing-steps.ts:9-14), so an asterisk a prompt holds is drawn as the asterisk operator,
// which looks the same and is no mark. No prompt or dealer held one on 2026-10-05.
const MARK = "*";
const LOOKALIKE = "∗";

export function hostLine(ex: Exercise): string {
  const plain = ex.prompt.replaceAll(MARK, LOOKALIKE);
  const word = keyWord(ex);
  const found = word === null ? null : matchPhrase(plain, word.replaceAll(MARK, LOOKALIKE));
  if (!found) return plain;
  const end = found.index + found[0].length;
  return `${plain.slice(0, found.index)}${MARK}${found[0]}${MARK}${plain.slice(end)}`;
}

export function keyWord(ex: Exercise): string | null {
  const labels = optionLabels(ex);
  for (const phrase of [namedTerm(ex.prompt), kindTerm(ex)]) {
    const found = phrase === null ? null : findPhrase(ex.prompt, phrase);
    if (found !== null && !labels.some((label) => overlaps(label, found))) return found;
  }
  return null;
}

function namedTerm(prompt: string): string | null {
  const called = CALLED.exec(prompt)?.[1]?.trim();
  if (called && called.split(" ").length <= TERM_WORDS) return called;
  return DEFINED.map((pattern) => pattern.exec(prompt)?.[1]).find((term) => term !== undefined) ?? null;
}

function kindTerm(ex: Exercise): string | null {
  if (ex.kind === "preflop") return withoutArticle(seatPlace(ex.seat));
  if (ex.kind === "outs") return categoryName(ex.target);
  if (ex.kind === "odds") return oddsTerm(ex);
  return null;
}

function oddsTerm(ex: OddsExercise): string | null {
  if (ex.ask === "pot-odds") return "share of the final pot";
  return CARDS_TO_COME[ex.ask][`${ex.street}-${ex.cardsToCome}`] ?? null;
}

function withoutArticle(phrase: string): string {
  return phrase.replace(/^(?:the|an?) /, "");
}

function matchPhrase(text: string, phrase: string): RegExpExecArray | null {
  return new RegExp(`\\b${phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").exec(text);
}

function findPhrase(text: string, phrase: string): string | null {
  return matchPhrase(text, phrase)?.[0] ?? null;
}

function overlaps(label: string, phrase: string): boolean {
  return findPhrase(label, phrase) !== null || findPhrase(phrase, label) !== null;
}
