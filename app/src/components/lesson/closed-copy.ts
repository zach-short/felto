import { clockStyle, formatClockTime, type ClockStyle } from "@/reminder/clock-format";

export const OUT_OF_HEARTS = "Out of hearts for now.";

export function nextLifeLine(nextLife: Date | null, style: ClockStyle = clockStyle()): string {
  if (!nextLife) return "One more is ready soon.";
  return `One more is ready at ${formatClockTime(nextLife, style)}.`;
}
