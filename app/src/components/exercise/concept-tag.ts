import { keyWord } from "@/components/exercise/host-speech";
import type { CastRole } from "@/content/cast";
import type { Exercise } from "@/content/schema";

export const NEW_CONCEPT_LABEL = "NEW CONCEPT";

export function showsConceptTag(ex: Exercise, host: CastRole): boolean {
  return host === "fish" && ex.kind === "concept" && keyWord(ex) !== null;
}
