import { exercisesByIds, unitExercises } from "@/components/boss/unit-exercises";
import type { Session } from "@/components/lesson/lesson-run";
import { DEALERS } from "@/drills/deal";
import { drawBoss } from "@/game/boss";
import { withDealtSlots } from "@/game/dealt-slots";
import { isOpenAtLives } from "@/game/lives";
import { pathNodes } from "@/game/path";
import type { PlayerState } from "@/game/player-state";
import { PATH_OUTLINE } from "@/components/path/path-outline";

export type SessionAccess =
  | { kind: "open"; session: Session }
  | { kind: "missing" }
  | { kind: "locked" }
  | { kind: "no-lives" };

export function bossAccess(state: PlayerState, unitId: string, now: Date, seed: number): SessionAccess {
  const pool = unitExercises(unitId);
  if (!pool) return { kind: "missing" };
  const node = pathNodes(state, PATH_OUTLINE).find((candidate) => candidate.id === `${unitId}:boss`);
  if (!node || node.status === "locked") return { kind: "locked" };
  if (!isOpenAtLives("boss", state, now)) return { kind: "no-lives" };
  const ids = drawBoss(pool.map((exercise) => exercise.id), seed);
  const exercises = withDealtSlots(exercisesByIds(pool, ids), seed, DEALERS);
  return { kind: "open", session: { kind: "boss", id: unitId, host: "shark", exercises } };
}
