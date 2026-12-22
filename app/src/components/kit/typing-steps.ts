export type LinePart = { text: string; key: boolean };
export type TypedPart = LinePart & { shown: boolean };

export function parseLine(line: string): LinePart[] {
  return line
    .split("*")
    .map((text, i) => ({ text, key: i % 2 === 1 }))
    .filter((part) => part.text !== "");
}

export function plainLine(parts: LinePart[]): string {
  return parts.map((part) => part.text).join("");
}

export function lineLength(parts: LinePart[]): number {
  return parts.reduce((sum, part) => sum + Array.from(part.text).length, 0);
}

export function typedCount(elapsedMs: number, msPerChar: number, total: number): number {
  if (msPerChar <= 0) return total;
  return Math.min(total, Math.max(0, Math.floor(elapsedMs / msPerChar)));
}

export function typedParts(parts: LinePart[], count: number): TypedPart[] {
  let left = count;
  return parts.flatMap((part) => {
    const chars = Array.from(part.text);
    const shown = Math.min(chars.length, Math.max(0, left));
    left -= chars.length;
    const pieces: TypedPart[] = [];
    if (shown > 0) pieces.push({ ...part, text: chars.slice(0, shown).join(""), shown: true });
    if (shown < chars.length) pieces.push({ ...part, text: chars.slice(shown).join(""), shown: false });
    return pieces;
  });
}
