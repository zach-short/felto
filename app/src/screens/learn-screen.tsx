import { LearnPath } from "@/components/path/learn-path";
import { PathGreeting } from "@/components/path/path-greeting";
import { greetingMood, pathUnits } from "@/components/path/path-view-model";
import { RecoveredBanner } from "@/components/recovered-banner";
import { Screen } from "@/components/screen";
import { StatBar } from "@/components/stat-bar";
import { statValues } from "@/components/stat-values";
import { usePlayer } from "@/storage/use-player";

export function LearnScreen() {
  const { status, state } = usePlayer();
  const now = new Date();
  return (
    <Screen top={<StatBar values={statValues(state, now)} />}>
      {status === "recovered" ? <RecoveredBanner /> : null}
      <PathGreeting mood={greetingMood(state, now)} />
      <LearnPath units={pathUnits(state)} />
    </Screen>
  );
}
