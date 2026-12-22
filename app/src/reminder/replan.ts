import { dayKey } from "@/game/day-key";
import type { PlayerState } from "@/game/player-state";
import { finishedToday } from "@/game/streak";
import type { PlannedReminder } from "@/reminder/plan";
import { planReminders } from "@/reminder/plan";

export type ReminderDevice = {
  permission: () => Promise<"granted" | "denied" | "undetermined">;
  ask: () => Promise<unknown>;
  cancelOwn: () => Promise<void>;
  schedule: (reminder: PlannedReminder) => Promise<void>;
};

// BD-18 and BD-12: the clock is read when the replan runs, not when the screen last rendered, so
// a replan at 19:30 never plans today's 19:00 (audit of item 15, B1). Each reminder is scheduled
// on its own: one that fails, as iOS fails a trigger time already past, never empties the week.
// Returns the number scheduled.
export async function replan(state: PlayerState, clock: () => Date, device: ReminderDevice): Promise<number> {
  await device.cancelOwn();
  if ((await device.permission()) !== "granted") return 0;
  let scheduled = 0;
  for (const reminder of planReminders(state, clock())) {
    if (reminder.date.getTime() <= clock().getTime()) continue;
    try {
      await device.schedule(reminder);
      scheduled++;
    } catch {
      // Dropped on purpose: see above
    }
  }
  return scheduled;
}

export function noticeFinish(seenDay: string | null, state: PlayerState, now: Date) {
  const today = dayKey(now);
  const done = finishedToday(state, now);
  return { ask: done && seenDay !== today, seenDay: done ? today : seenDay };
}

export function seenAtMount(state: PlayerState, now: Date): string | null {
  return finishedToday(state, now) ? dayKey(now) : null;
}
