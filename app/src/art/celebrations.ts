export type CelebrationName =
  | "lesson_complete"
  | "perfect_lesson"
  | "boss_beaten"
  | "review_done"
  | "practice_done"
  | "unit_complete"
  | "streak_extended"
  | "streak_milestone"
  | "xp_milestone"
  | "achievement"
  | "royal_flush"
  | "chip_jackpot"
  | "all_in_win"
  | "hot_streak"
  | "hearts_refilled"
  | "gems_earned"
  | "daily_goal"
  | "welcome";

export const CELEBRATION_NAMES: readonly CelebrationName[] = [
  "lesson_complete",
  "perfect_lesson",
  "boss_beaten",
  "review_done",
  "practice_done",
  "unit_complete",
  "streak_extended",
  "streak_milestone",
  "xp_milestone",
  "achievement",
  "royal_flush",
  "chip_jackpot",
  "all_in_win",
  "hot_streak",
  "hearts_refilled",
  "gems_earned",
  "daily_goal",
  "welcome",
];

export type CelebrationMode = "play" | "end" | "none";

export function celebrationMode(motionAllowed: boolean, failed: boolean): CelebrationMode {
  if (failed) return "none";
  return motionAllowed ? "play" : "end";
}
