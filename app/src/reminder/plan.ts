import { CAST } from "@/content/cast";
import { addDays, dayKey } from "@/game/day-key";
import type { PlayerState } from "@/game/player-state";
import { currentStreak, finishedToday } from "@/game/streak";

export const PLAN_DAYS = 7;

export const REMINDER_ID_PREFIX = "felto.reminder.";

export type PlannedReminder = { id: string; date: Date; title: string; body: string };

export function planReminders(state: PlayerState, now: Date): PlannedReminder[] {
  const { on, hour, minute } = state.settings.reminder;
  if (!on) return [];
  const today = dayKey(now);
  const planned: PlannedReminder[] = [];
  for (let offset = 0; offset < PLAN_DAYS; offset++) {
    const day = addDays(today, offset);
    const date = atLocalTime(day, hour, minute);
    if (date.getTime() <= now.getTime()) continue;
    if (offset === 0 && finishedToday(state, now)) continue;
    planned.push(reminderFor(state, day, date));
  }
  return planned;
}

export function atLocalTime(day: string, hour: number, minute: number): Date {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year, month - 1, date, hour, minute);
}

function reminderFor(state: PlayerState, day: string, date: Date): PlannedReminder {
  const streak = currentStreak(state, date);
  return { id: `${REMINDER_ID_PREFIX}${day}`, date, title: reminderTitle(), body: reminderBody(streak) };
}

export function reminderTitle(): string {
  return `${CAST.fish} saved you a seat`;
}

export function reminderBody(streak: number): string {
  if (streak > 0) return `Your ${streak}-day streak is waiting. One quick lesson keeps it going.`;
  return "One quick lesson starts a new streak.";
}
