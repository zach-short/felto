import type { DrillKind } from "@/drills/deal";
import { OPENED_BY } from "@/drills/open-kinds";

export function devDeal(value: string | undefined): DrillKind | null {
  if (!__DEV__ || value === undefined) return null;
  return isDrillKind(value) ? value : null;
}

function isDrillKind(value: string): value is DrillKind {
  return Object.prototype.hasOwnProperty.call(OPENED_BY, value);
}
