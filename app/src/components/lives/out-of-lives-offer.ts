import { DIALS } from "@/config/dials";
import { livesAt, nextLifeAt } from "@/game/lives";
import type { PlayerState } from "@/game/player-state";

export type OutOfLivesOffer = {
  lives: number;
  nextLife: Date | null;
  gems: number;
  price: number;
  canRefill: boolean;
};

export function outOfLivesOffer(state: PlayerState, now: Date): OutOfLivesOffer {
  const lives = livesAt(state, now);
  const price = DIALS.lifeRefillGems;
  const canRefill = lives < DIALS.maxLives && state.gems >= price;
  return { lives, nextLife: nextLifeAt(state, now), gems: state.gems, price, canRefill };
}
