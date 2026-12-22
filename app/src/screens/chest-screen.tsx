import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";

import { chestMoment } from "@/components/chest/chest-moment";
import { ChestView } from "@/components/chest/chest-view";
import { LessonButton } from "@/components/lesson/lesson-button";
import { LessonFrame } from "@/components/lesson/lesson-frame";
import { useAnswerFeedback } from "@/feedback/use-answer-feedback";
import { chestPrize } from "@/game/chest";
import { usePlayer } from "@/storage/use-player";

export function ChestScreen() {
  const { unit } = useLocalSearchParams<{ unit: string }>();
  const unitId = unit ?? "";
  const router = useRouter();
  const { state, actions } = usePlayer();
  const feedback = useAnswerFeedback();
  const [openedHere, setOpenedHere] = useState(false);
  const moment = chestMoment(state, unitId, openedHere);
  const open = () => {
    setOpenedHere(true);
    actions.openChest(unitId);
    feedback.chestOpen();
  };
  const button =
    moment === "ready" ? (
      <LessonButton label="Open the chest" onPress={open} />
    ) : (
      <LessonButton label="Back to the path" onPress={() => router.back()} />
    );
  return (
    <LessonFrame bottom={button}>
      <ChestView moment={moment} gems={state.gems} prize={chestPrize(state, unitId)} />
    </LessonFrame>
  );
}
