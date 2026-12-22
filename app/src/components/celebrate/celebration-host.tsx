import { useSegments } from "expo-router";

import { layerCopy } from "@/components/celebrate/celebration-copy";
import { CelebrationLayer } from "@/components/celebrate/celebration-layer";
import { useCelebrationQueue } from "@/components/celebrate/use-celebration-queue";
import { usePlayer } from "@/storage/use-player";

export function CelebrationHost() {
  const { state } = usePlayer();
  const { current, next } = useCelebrationQueue(state);
  const [first] = useSegments();
  if (current === null || first !== "(tabs)") return null;
  const { id, moment } = current;
  return <CelebrationLayer key={id} name={moment.name} copy={layerCopy(moment)} onContinue={next} />;
}
