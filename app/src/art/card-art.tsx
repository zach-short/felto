import { Art } from "@/art/art";
import { cardArtName } from "@/art/names";
import type { CardCode } from "@/cards/card";

type CardArtProps = {
  card: CardCode;
  width: number;
};

export function CardArt({ card, width }: CardArtProps) {
  return <Art name={cardArtName(card)} width={width} />;
}
