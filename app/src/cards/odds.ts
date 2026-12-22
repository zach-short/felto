export type Street = "flop" | "turn";

const UNSEEN: Readonly<Record<Street, number>> = { flop: 47, turn: 46 };

function checkAmounts(pot: number, bet: number): void {
  if (!(pot > 0) || !(bet > 0)) throw new Error(`pot ${pot} and bet ${bet} must be above 0`);
}

export function requiredEquity(pot: number, bet: number): number {
  checkAmounts(pot, bet);
  return bet / (pot + 2 * bet);
}

export function potOddsRatio(pot: number, bet: number): { win: number; risk: number } {
  checkAmounts(pot, bet);
  return { win: pot + bet, risk: bet };
}

export function ruleOfTwoAndFour(outs: number, cardsToCome: 1 | 2): number {
  return outs * (cardsToCome === 2 ? 4 : 2);
}

export function exactEquity(outs: number, street: Street, cardsToCome: 1 | 2): number {
  const unseen = UNSEEN[street];
  if (cardsToCome === 2 && street !== "flop") throw new Error("two cards come only from the flop");
  if (outs < 0 || outs > unseen) throw new Error(`${outs} outs is not possible`);
  if (cardsToCome === 1) return outs / unseen;
  return 1 - ((unseen - outs) * (unseen - 1 - outs)) / (unseen * (unseen - 1));
}

export function toPercent(fraction: number): number {
  return Math.round(fraction * 100);
}

export function requiredPercent(pot: number, bet: number): number {
  checkAmounts(pot, bet);
  return Math.round((100 * bet) / (pot + 2 * bet));
}
