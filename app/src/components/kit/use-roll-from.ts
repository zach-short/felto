import { useState } from "react";

export type Roll = { from: number; to: number; change: number };

export function useRollFrom(value: number): Roll {
  const [roll, setRoll] = useState<Roll>({ from: value, to: value, change: 0 });
  if (roll.to === value) return roll;
  const next = { from: roll.to, to: value, change: roll.change + 1 };
  setRoll(next);
  return next;
}
