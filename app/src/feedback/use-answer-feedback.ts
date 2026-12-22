import { useEffect } from "react";

import { loadEffects, playEffect } from "@/feedback/effects";
import { buzz, type Touch } from "@/feedback/haptics";
import { feedbackMoment, prepareSound } from "@/feedback/moments";
import { usePlayer } from "@/storage/use-player";

export function useAnswerFeedback() {
  const { state } = usePlayer();
  const { sound, haptics } = state.settings;
  useEffect(() => prepareSound(sound, loadEffects), [sound]);
  const devices = { sound, haptics, play: playEffect, buzz: async (touch: Touch) => buzz(touch, haptics) };
  return {
    right: feedbackMoment("answer_right", "success", devices),
    wrong: feedbackMoment("answer_wrong", "rigid", devices),
    finish: feedbackMoment("lesson_finish", "success", devices),
    bossPass: feedbackMoment("boss_pass", "success", devices),
    bossFail: feedbackMoment("boss_fail", "rigid", devices),
    chestOpen: feedbackMoment("chest_open", "success", devices),
  };
}
