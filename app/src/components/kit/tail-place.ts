export type TailSide = "left" | "right" | "top" | "bottom";

type Borders = { borderLeftWidth?: number; borderRightWidth?: number; borderTopWidth?: number; borderBottomWidth?: number };

export type TailPlace = Borders & {
  left?: number | `${number}%`;
  right?: number;
  top?: number | `${number}%`;
  bottom?: number;
  marginLeft?: number;
  marginTop?: number;
};

const POINT_SIDES: Record<TailSide, (keyof Borders)[]> = {
  left: ["borderLeftWidth", "borderBottomWidth"],
  right: ["borderTopWidth", "borderRightWidth"],
  top: ["borderTopWidth", "borderLeftWidth"],
  bottom: ["borderRightWidth", "borderBottomWidth"],
};

export function tailPlace(side: TailSide, size: number, border: number): TailPlace {
  const across = -(size + border) / 2;
  const along = -size / 2;
  const borders = Object.fromEntries(POINT_SIDES[side].map((name) => [name, border])) as Borders;
  if (side === "left") return { ...borders, left: across, top: "50%", marginTop: along };
  if (side === "right") return { ...borders, right: across, top: "50%", marginTop: along };
  if (side === "top") return { ...borders, top: across, left: "50%", marginLeft: along };
  return { ...borders, bottom: across, left: "50%", marginLeft: along };
}

export function tailReach(size: number, border: number): number {
  return (size * Math.SQRT2) / 2 - border / 2;
}
