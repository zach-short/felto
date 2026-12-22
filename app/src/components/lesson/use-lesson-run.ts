import { useReducer, useRef, useState } from "react";

import { answerLabel } from "@/components/exercise/exercise-view-model";
import { costsLives, RUN_START, runStep, type Session } from "@/components/lesson/lesson-run";
import { answerToRecord, sessionEnd } from "@/components/lesson/session-end";
import { performCheck, performContinue } from "@/components/lesson/session-steps";
import { PATH_OUTLINE } from "@/components/path/path-outline";
import type { Exercise } from "@/content/schema";
import { DIALS } from "@/config/dials";
import { useAnswerFeedback } from "@/feedback/use-answer-feedback";
import { useSound } from "@/feedback/use-sound";
import { answerMoment, type AnswerMoment } from "@/game/answer-moment";
import { bossPasses } from "@/game/boss";
import { livesAt } from "@/game/lives";
import { usePlayer } from "@/storage/use-player";

type FeedbackWords = { answer: string; explanation: string; moment: AnswerMoment | null };

export function useLessonRun(session: Session, start = 0, pick: number | null = null) {
  const { state, actions } = usePlayer();
  const feedback = useAnswerFeedback();
  const play = useSound();
  const [run, dispatch] = useReducer(runStep, { ...RUN_START, index: start, choice: pick });
  const movedOnFrom = useRef(-1);
  const checkedFor = useRef(-1);
  const history = useRef<boolean[]>([]);
  const [feedbackWords, setFeedbackWords] = useState<FeedbackWords>({ answer: "", explanation: "", moment: null });
  const size = session.exercises.length;
  const exercise = session.exercises[Math.min(run.index, size - 1)];
  const choose = (choice: number) => dispatch({ type: "choose", choice });
  const check = () =>
    performCheck(run, exercise, checkedFor, {
      dispatch,
      record: (right) => {
        history.current = [...history.current, right];
        const answer = answerToRecord(session, exercise.id, right);
        if (answer) actions.recordAnswer(answer);
      },
      showWords: (shown: Exercise) =>
        setFeedbackWords({
          answer: answerLabel(shown),
          explanation: shown.explanation,
          moment: answerMoment(shown, history.current),
        }),
      playRight: feedback.right,
      playWrong: () => {
        feedback.wrong();
        if (costsLives(session)) play(DIALS.heartSound);
      },
    });
  const moveOn = () =>
    performContinue(run, size, movedOnFrom, {
      dispatch,
      livesLeft: () => (costsLives(session) ? livesAt(state, new Date()) : Number.POSITIVE_INFINITY),
      finish: () => {
        const end = sessionEnd(session, run, size);
        if (end.type === "placement") actions.finishPlacement(end.run, PATH_OUTLINE);
        else actions.finishSession(end.result);
      },
      playFinish: finishMoment(session, run.right, feedback),
    });
  const onFeedback = () => run.phase === "feedback" && movedOnFrom.current !== run.answered;
  return { run, exercise, size, feedbackWords, choose, check, moveOn, onFeedback };
}

function finishMoment(session: Session, right: number, feedback: ReturnType<typeof useAnswerFeedback>) {
  if (session.kind !== "boss") return feedback.finish;
  return bossPasses(right) ? feedback.bossPass : feedback.bossFail;
}
