import { openChest } from "@/game/chest";
import type { FixtureName } from "@/game/fixtures";
import { fixtureState } from "@/game/fixtures";
import { buyFreeze } from "@/game/freeze";
import { countDealtHand } from "@/game/gto-allowance";
import { addSession } from "@/game/gto-session";
import { refillLives } from "@/game/lives";
import type { PathOutline } from "@/game/path";
import type { PlacementRun } from "@/game/placement";
import { completeOnboarding, finishPlacement } from "@/game/placement";
import type { GtoSessionRecord, PlayerState } from "@/game/player-state";
import type { Answer, SessionResult } from "@/game/session";
import { finishSession, recordAnswer } from "@/game/session";
import { resetProgress, setHaptics, setLoganMode, setReminderOn, setReminderTime, setSound } from "@/game/settings";
import type { PlayerCell } from "@/storage/player-cell";

type Change = (state: PlayerState, now: Date) => PlayerState;

type Outcome<Reason extends string> =
  | { ok: true; state: PlayerState }
  | { ok: false; reason: Reason };

type BackUp = (state: PlayerState, now: Date) => void;

export function playerActions(
  cell: PlayerCell,
  clock: () => Date = () => new Date(),
  backUp: BackUp = () => undefined,
) {
  const apply = (change: Change) => cell.set(change(cell.get(), clock()));
  function commit<Reason extends string>(
    decide: (state: PlayerState, now: Date) => Outcome<Reason>,
  ): Outcome<Reason> {
    const outcome = decide(cell.get(), clock());
    if (outcome.ok) cell.set(outcome.state);
    return outcome;
  }
  return {
    recordAnswer: (answer: Answer) => apply((s, now) => recordAnswer(s, answer, now)),
    finishSession: (result: SessionResult) => apply((s, now) => finishSession(s, result, now)),
    openChest: (unitId: string) => apply((s) => openChest(s, unitId)),
    finishPlacement: (run: PlacementRun, outline: PathOutline) =>
      apply((s) => finishPlacement(s, run, outline)),
    completeOnboarding: () => apply((s) => completeOnboarding(s)),
    setSound: (sound: boolean) => apply((s) => setSound(s, sound)),
    setHaptics: (haptics: boolean) => apply((s) => setHaptics(s, haptics)),
    setLoganMode: (loganMode: boolean) => apply((s) => setLoganMode(s, loganMode)),
    setReminderOn: (on: boolean) => apply((s) => setReminderOn(s, on)),
    setReminderTime: (hour: number, minute: number) => apply((s) => setReminderTime(s, hour, minute)),
    resetProgress: () =>
      apply((s, now) => {
        backUp(s, now);
        return resetProgress(s, now);
      }),
    // BD-13: only the development fixture route calls this
    loadFixture: (name: FixtureName, outline: PathOutline) =>
      apply((_, now) => fixtureState(name, outline, now)),
    refillLives: () => commit(refillLives),
    dealGtoHand: () => commit(countDealtHand),
    finishGtoSession: (record: GtoSessionRecord) => apply((s) => addSession(s, record)),
    buyFreeze: () => commit(buyFreeze),
  };
}

export type PlayerActions = ReturnType<typeof playerActions>;
