import type { Session } from "@/components/lesson/lesson-run";
import { UNITS } from "@/content/catalog";
import type { UnitId } from "@/content/schema";
import type { ColourName } from "@/theme/tokens";

const UNIT_COLOUR: Record<UnitId, ColourName> = {
  hands: "unitHands",
  table: "unitTable",
  preflop: "unitPreflop",
  odds: "unitOdds",
};

export function sessionUnit(session: Pick<Session, "kind" | "id">): UnitId | null {
  if (session.kind === "boss" || session.kind === "review") return UNITS.find((unit) => unit.id === session.id)?.id ?? null;
  if (session.kind !== "lesson") return null;
  return UNITS.find((unit) => unit.lessons.some((lesson) => lesson.id === session.id))?.id ?? null;
}

export function chosenColour(session: Pick<Session, "kind" | "id">): ColourName {
  const unit = sessionUnit(session);
  return unit ? UNIT_COLOUR[unit] : "accent";
}
