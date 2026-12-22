import { useLocalSearchParams, useRouter } from "expo-router";
import { useRef, useState } from "react";
import { StyleSheet, View } from "react-native";

import { HEARTS_REFILLED } from "@/components/celebrate/celebration-copy";
import { CelebrationLayer } from "@/components/celebrate/celebration-layer";
import { outOfLivesOffer } from "@/components/lives/out-of-lives-offer";
import { OutOfLivesSheet } from "@/components/lives/out-of-lives-sheet";
import { refilledRoute } from "@/components/path/stop-route";
import { usePlayer } from "@/storage/use-player";

export function OutOfLivesScreen() {
  const { kind, id } = useLocalSearchParams<{ kind?: string; id?: string }>();
  const router = useRouter();
  const { state, actions } = usePlayer();
  const [now] = useState(() => new Date());
  // The sheet calls onDismiss as it closes, also after a refill has already moved on
  const leaving = useRef(false);
  const close = () => {
    if (leaving.current) return;
    leaving.current = true;
    router.back();
  };
  const [refilled, setRefilled] = useState(false);
  const movedOn = useRef(false);
  const refill = () => {
    if (leaving.current || !actions.refillLives().ok) return;
    leaving.current = true;
    setRefilled(true);
  };
  const moveOn = () => {
    if (movedOn.current) return;
    movedOn.current = true;
    const next = refilledRoute(kind, id);
    if (next) router.replace(next);
    else router.back();
  };
  return (
    <View style={styles.fill}>
      <OutOfLivesSheet shown={!refilled} offer={outOfLivesOffer(state, now)} onRefill={refill} onClose={close} />
      {refilled ? <CelebrationLayer name="hearts_refilled" copy={HEARTS_REFILLED} onContinue={moveOn} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
