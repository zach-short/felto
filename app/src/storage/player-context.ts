import { createContext } from "react";

import type { PlayerState } from "@/game/player-state";
import type { PlayerActions } from "@/storage/player-actions";
import type { LoadResult } from "@/storage/player-store";

export type PlayerContextValue = {
  status: LoadResult["status"];
  backupKey: string | null;
  state: PlayerState;
  actions: PlayerActions;
};

export const PlayerContext = createContext<PlayerContextValue | null>(null);
