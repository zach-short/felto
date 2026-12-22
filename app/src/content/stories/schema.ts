import type { Pose } from "@/art/names";
import type { CardCode } from "@/cards/card";
import type { HandCategory } from "@/cards/evaluate";
import type { UnitId } from "@/content/schema";

export interface Slide {
  readonly pose: Pose;
  readonly title: string;
  readonly body: string;
  readonly cards?: readonly CardCode[];
  readonly key?: HandCategory;
}

export interface Story {
  readonly unit: UnitId;
  readonly slides: readonly Slide[];
}
