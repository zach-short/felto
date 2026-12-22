import type { PlayerState } from "@/game/player-state";

export type PlayerCell = {
  get(): PlayerState;
  set(next: PlayerState): void;
};

export function createPlayerCell(
  initial: PlayerState,
  onChange: (next: PlayerState) => void,
): PlayerCell {
  let latest = initial;
  return {
    get: () => latest,
    set: (next) => {
      latest = next;
      onChange(next);
    },
  };
}
