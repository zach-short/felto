import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import { runInTurn } from "@/reminder/queue";
import type { ScheduledReminder } from "@/reminder/reminder-device";
import { listOwnReminders } from "@/reminder/reminder-device";

export type ScheduledList = ScheduledReminder[] | "loading" | "failed";

export function useScheduledList(): ScheduledList {
  const [list, setList] = useState<ScheduledList>("loading");
  useFocusEffect(
    useCallback(() => {
      void runInTurn(async () => {
        try {
          setList(await listOwnReminders());
        } catch {
          setList("failed");
        }
      });
    }, []),
  );
  return list;
}
