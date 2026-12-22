import { useMemo, useState } from "react";

import type { Hand } from "@/gto/hand";
import type { GtoAction } from "@/gto/key";
import { act, advance, newHand } from "@/gto/play";

import { tableView } from "./table-view";

export function useTableHand(seed: number, onHand?: (hand: Hand) => void) {
  const [hand, setHand] = useState(() => newHand(seed));
  const view = useMemo(() => tableView(hand), [hand]);
  const choose = (action: GtoAction) => {
    const next = advance(act(hand, action));
    setHand(next);
    onHand?.(next);
  };
  return { hand, view, choose };
}
