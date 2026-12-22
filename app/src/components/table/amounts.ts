import type { GtoAction } from "@/gto/key";
import { toBigBlinds } from "@/gto/table";
import type { Option } from "@/gto/turn";

export function formatBb(chips: number): string {
  return String(toBigBlinds(chips));
}

export function formatNet(chips: number): string {
  return chips > 0 ? `+${formatBb(chips)}` : formatBb(chips);
}

const VERBS: Readonly<Record<Exclude<GtoAction, "fold" | "call">, string>> = {
  open: "Open",
  "3bet": "3-bet",
  "4bet": "4-bet",
  "5bet": "All in",
};

export function actionLabel(option: Option, alreadyIn: number): string {
  if (option.action === "fold") return "Fold";
  if (option.action === "call") return `Call ${formatBb(option.total - alreadyIn)}`;
  return `${VERBS[option.action]} ${formatBb(option.total)}`;
}
