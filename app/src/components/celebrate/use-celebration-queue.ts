import { useState } from "react";

import { stateMoments, type StateMoment } from "@/game/celebration-moments";
import type { PlayerState } from "@/game/player-state";

export type QueuedMoment = { id: number; moment: StateMoment };

type Queue = { items: QueuedMoment[]; added: number };

export function useCelebrationQueue(state: PlayerState) {
  const [seen, setSeen] = useState(state);
  const [queue, setQueue] = useState<Queue>({ items: [], added: 0 });
  if (state !== seen) {
    setSeen(state);
    const found = stateMoments(seen, state, new Date());
    if (found.length > 0) setQueue((latest) => enqueue(latest, found));
  }
  const next = () => setQueue((latest) => ({ ...latest, items: latest.items.slice(1) }));
  return { current: queue.items.length > 0 ? queue.items[0] : null, next };
}

function enqueue(queue: Queue, found: readonly StateMoment[]): Queue {
  const items = found.map((moment, index) => ({ id: queue.added + index, moment }));
  return { items: [...queue.items, ...items], added: queue.added + found.length };
}
