import type { Href } from "expo-router";

import { isOpenAtLives } from "@/game/lives";
import type { PathNode } from "@/game/path";
import type { PlayerState } from "@/game/player-state";

export function stopRoute(node: PathNode, state: PlayerState, now: Date): Href | null {
  if (node.status === "locked") return null;
  if (node.kind === "review") return { pathname: "/review/[unit]", params: { unit: node.unitId } };
  const id = node.kind === "lesson" ? node.id : node.unitId;
  if (!isOpenAtLives(node.kind, state, now)) return { pathname: "/out-of-lives", params: { kind: node.kind, id } };
  if (node.kind === "lesson") return { pathname: "/lesson/[id]", params: { id } };
  return { pathname: "/boss/[unit]", params: { unit: id } };
}

export function refilledRoute(kind: string | undefined, id: string | undefined): Href | null {
  if (!id) return null;
  if (kind === "lesson") return { pathname: "/lesson/[id]", params: { id } };
  if (kind === "boss") return { pathname: "/boss/[unit]", params: { unit: id } };
  return null;
}
