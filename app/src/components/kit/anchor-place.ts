export type Rect = { x: number; y: number; width: number; height: number };
export type Size = { width: number; height: number };
export type Side = "below" | "above";

export type Placement = {
  left: number;
  top: number;
  side: Side;
  arrowX: number;
};

export type PlaceRules = {
  gap: number;
  margin: number;
  arrowInset: number;
};

export function placeCard(target: Rect, card: Size, layer: Size, rules: PlaceRules): Placement {
  const side = chooseSide(target, card, layer, rules);
  const top = side === "below" ? target.y + target.height + rules.gap : target.y - rules.gap - card.height;
  const centre = target.x + target.width / 2;
  const left = clamp(centre - card.width / 2, rules.margin, layer.width - rules.margin - card.width);
  const arrowX = clamp(centre - left, rules.arrowInset, card.width - rules.arrowInset);
  return { left, top, side, arrowX };
}

function chooseSide(target: Rect, card: Size, layer: Size, rules: PlaceRules): Side {
  const below = layer.height - rules.margin - (target.y + target.height + rules.gap);
  const above = target.y - rules.gap - rules.margin;
  return below < card.height && above > below ? "above" : "below";
}

export function arrowPlace(placement: Placement, size: number, cardHeight: number): { left: number; top: number } {
  const top = placement.side === "below" ? -size / 2 : cardHeight - size / 2;
  return { left: placement.arrowX - size / 2, top };
}

export function arrowGap(size: number, spare: number): number {
  return (size * Math.SQRT2) / 2 + spare;
}

function clamp(value: number, low: number, high: number): number {
  return Math.max(low, Math.min(value, high));
}
