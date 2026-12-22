export const LOGAN_LINE = "I am so proud of you. I love you.";

export function loganLine(loganMode: boolean): string | null {
  return loganMode ? LOGAN_LINE : null;
}
