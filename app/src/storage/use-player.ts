import { useContext } from "react";

import type { PlayerContextValue } from "@/storage/player-context";
import { PlayerContext } from "@/storage/player-context";

export function usePlayer(): PlayerContextValue {
  const value = useContext(PlayerContext);
  if (value === null) throw new Error("usePlayer needs a PlayerProvider above it");
  return value;
}
