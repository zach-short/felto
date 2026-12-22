import { CAST } from "@/content/cast";
import { DIALS } from "@/config/dials";
import type { AnswerMoment } from "@/game/answer-moment";
import type { StateMoment } from "@/game/celebration-moments";

export type LayerCopy = { title: string; line: string };

export function layerCopy(moment: StateMoment): LayerCopy {
  if (moment.name === "welcome") {
    return { title: "Welcome aboard!", line: `${CAST.fish}, ${CAST.squid} and ${CAST.shark} are glad you sat down.` };
  }
  if (moment.name === "xp_milestone") {
    return { title: `${grouped(moment.count)} XP!`, line: "Every right answer got you here." };
  }
  const title = `${grouped(moment.count)} day streak!`;
  if (moment.name === "streak_milestone") {
    return { title, line: `${moment.count} days in a row. ${CAST.fish} is proud of you.` };
  }
  return { title, line: "You came back. That is how it sticks." };
}

export const HEARTS_REFILLED: LayerCopy = { title: "Hearts full!", line: "Back to the table." };

export function sheetHeading(moment: AnswerMoment): string {
  if (moment === "royal_flush") return "Royal flush!";
  if (moment === "all_in_win") return "All in, and right!";
  return `${DIALS.hotStreakRun} in a row!`;
}

function grouped(count: number): string {
  return String(count).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
