import type { PlayerState } from "@/game/player-state";
import { freshState } from "@/game/player-state";

export function setSound(state: PlayerState, sound: boolean): PlayerState {
  return { ...state, settings: { ...state.settings, sound } };
}

export function setHaptics(state: PlayerState, haptics: boolean): PlayerState {
  return { ...state, settings: { ...state.settings, haptics } };
}

export function setLoganMode(state: PlayerState, loganMode: boolean): PlayerState {
  return { ...state, settings: { ...state.settings, loganMode } };
}

export function setReminderOn(state: PlayerState, on: boolean): PlayerState {
  const reminder = { ...state.settings.reminder, on };
  return { ...state, settings: { ...state.settings, reminder } };
}

export function setReminderTime(state: PlayerState, hour: number, minute: number): PlayerState {
  if (!isClockTime(hour, minute)) return state;
  const reminder = { ...state.settings.reminder, hour, minute };
  return { ...state, settings: { ...state.settings, reminder } };
}

export function isClockTime(hour: number, minute: number): boolean {
  const whole = Number.isInteger(hour) && Number.isInteger(minute);
  return whole && hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59;
}

export function resetProgress(state: PlayerState, now: Date): PlayerState {
  return { ...freshState(now), onboarded: state.onboarded, settings: state.settings, gto: state.gto };
}
