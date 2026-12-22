import type { ReactNode } from "react";

import { CelebrationHost } from "@/components/celebrate/celebration-host";
import { ReminderSync } from "@/reminder/reminder-sync";
import { PlayerProvider } from "@/storage/player-provider";

export function RootProviders({ children }: { children: ReactNode }) {
  return (
    <PlayerProvider>
      <ReminderSync />
      {children}
      <CelebrationHost />
    </PlayerProvider>
  );
}
