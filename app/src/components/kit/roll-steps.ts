export type RollColumn = { strip: string[]; from: number; to: number };

export function digitsOf(value: number): string {
  return String(Math.max(0, Math.round(value)));
}

export function rollColumns(from: number, to: number): RollColumn[] {
  const before = digitsOf(from);
  const after = digitsOf(to);
  const width = Math.max(before.length, after.length);
  const up = Number(after) >= Number(before);
  const old = padBlank(before, width);
  const next = padBlank(after, width);
  return old.map((glyph, i) => column(glyph, next[i], up));
}

function padBlank(digits: string, width: number): string[] {
  return [...Array<string>(width - digits.length).fill(""), ...digits];
}

function column(old: string, next: string, up: boolean): RollColumn {
  if (old === next) return { strip: [next], from: 0, to: 0 };
  const path = old === "" || next === "" ? [old, next] : digitPath(Number(old), Number(next), up);
  const last = path.length - 1;
  return up ? { strip: path, from: 0, to: last } : { strip: [...path].reverse(), from: last, to: 0 };
}

function digitPath(old: number, next: number, up: boolean): string[] {
  const step = up ? 1 : 9;
  const steps = (up ? next - old + 10 : old - next + 10) % 10;
  return Array.from({ length: steps + 1 }, (_, i) => String((old + step * i) % 10));
}
