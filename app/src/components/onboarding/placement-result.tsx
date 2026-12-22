import { Mascot } from "@/art/mascot";
import { OnboardingResultBody } from "@/components/onboarding/onboarding-result-body";
import { placementCopy } from "@/components/onboarding/onboarding-copy";
import { ART_SCALE } from "@/theme/tokens";
import { useColumnWidth } from "@/theme/use-column-width";

type PlacementResultProps = { passed: boolean; right: number; size: number };

export function PlacementResult({ passed, right, size }: PlacementResultProps) {
  const column = useColumnWidth();
  const { title, line } = placementCopy(passed, right, size);
  return (
    <OnboardingResultBody
      art={<Mascot character="fish" pose={passed ? "cheer" : "happy"} width={column * ART_SCALE.finishMascot} />}
      title={title}
      line={line}
    />
  );
}
