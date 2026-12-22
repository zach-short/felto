import type { PlayerState } from "@/game/player-state";

export type PathOutline = {
  units: readonly { id: string; lessonIds: readonly string[] }[];
};

export type PathNode =
  | { kind: "lesson"; id: string; unitId: string; status: "locked" | "current" | "complete" }
  | { kind: "boss"; id: string; unitId: string; status: "locked" | "current" | "complete" }
  | { kind: "review"; id: string; unitId: string; status: "locked" | "open" };

export function unitDone(state: PlayerState, unitId: string): boolean {
  return state.passedBosses.includes(unitId) || state.placedUnits.includes(unitId);
}

export function placedPast(state: PlayerState, unitId: string): boolean {
  return state.placedUnits.includes(unitId) && !state.passedBosses.includes(unitId);
}

export function pathNodes(state: PlayerState, outline: PathOutline): PathNode[] {
  const playing = outline.units.findIndex((unit) => !unitDone(state, unit.id));
  return outline.units.flatMap((unit, index) => {
    if (unitDone(state, unit.id)) return doneUnitNodes(unit);
    return index === playing ? playingUnitNodes(state, unit) : lockedUnitNodes(state, unit);
  });
}

type OutlineUnit = PathOutline["units"][number];

function doneUnitNodes(unit: OutlineUnit): PathNode[] {
  const lessons = unit.lessonIds.map((id): PathNode => ({ kind: "lesson", id, unitId: unit.id, status: "complete" }));
  return [...lessons, ...tailNodes(unit.id, "complete", "open")];
}

function playingUnitNodes(state: PlayerState, unit: OutlineUnit): PathNode[] {
  const finished = unit.lessonIds.map((id) => state.finishedLessons.includes(id));
  const current = finished.indexOf(false);
  const lessons = unit.lessonIds.map((id, j): PathNode => {
    const status = finished[j] ? "complete" : j === current ? "current" : "locked";
    return { kind: "lesson", id, unitId: unit.id, status };
  });
  return [...lessons, ...tailNodes(unit.id, current === -1 ? "current" : "locked", "locked")];
}

function lockedUnitNodes(state: PlayerState, unit: OutlineUnit): PathNode[] {
  const lessons = unit.lessonIds.map((id): PathNode => {
    const status = state.finishedLessons.includes(id) ? "complete" : "locked";
    return { kind: "lesson", id, unitId: unit.id, status };
  });
  return [...lessons, ...tailNodes(unit.id, "locked", "locked")];
}

function tailNodes(unitId: string, boss: "locked" | "current" | "complete", review: "locked" | "open"): PathNode[] {
  return [
    { kind: "boss", id: `${unitId}:boss`, unitId, status: boss },
    { kind: "review", id: `${unitId}:review`, unitId, status: review },
  ];
}

export function finishedInUnit(state: PlayerState, lessonIds: readonly string[]): number {
  return lessonIds.filter((id) => state.finishedLessons.includes(id)).length;
}
