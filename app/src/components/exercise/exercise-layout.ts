import { DIALS } from "@/config/dials";
import { BUTTON_HEIGHT, MIN_STAT_ICON, SPACE } from "@/theme/tokens";

export type Size = { width: number; height: number };
export type Insets = { top: number; bottom: number };
export type Arrangement = "stack" | "split";
export type Density = "roomy" | "compact";

export const PANE_GAP = SPACE.lg;

const HEADER = MIN_STAT_ICON + SPACE.sm * 2;
const BUTTON_ROW = BUTTON_HEIGHT + DIALS.buttonEdge + SPACE.md * 2;
const SCROLL_PADDING = SPACE.md * 2;

export const DENSITY: Readonly<Record<Density, { rowPadding: number; blockGap: number }>> = {
  roomy: { rowPadding: SPACE.md, blockGap: SPACE.lg },
  compact: { rowPadding: SPACE.sm, blockGap: SPACE.md },
};

export function exerciseArrangement(window: Size, column: number): Arrangement {
  return window.height < column ? "split" : "stack";
}

export function paneWidth(column: number, arrangement: Arrangement): number {
  return arrangement === "split" ? (column - PANE_GAP) / 2 : column;
}

export function lessonBodySpace(window: Size, insets: Insets): number {
  return window.height - insets.top - insets.bottom - HEADER - BUTTON_ROW - SCROLL_PADDING;
}

export function compactSaving(rows: number, blocksAbove: number, arrangement: Arrangement): number {
  const padding = (DENSITY.roomy.rowPadding - DENSITY.compact.rowPadding) * 2 * rows;
  if (arrangement === "split") return padding;
  return padding + (DENSITY.roomy.blockGap - DENSITY.compact.blockGap) * blocksAbove;
}

export function exerciseDensity(space: number, rowsBottom: number, measuredIn: Density, saving: number): Density {
  const roomyBottom = measuredIn === "compact" ? rowsBottom + saving : rowsBottom;
  return roomyBottom > space ? "compact" : "roomy";
}
