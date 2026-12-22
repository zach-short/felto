import { OPENING_CHART as CHART } from "./opening-chart";
import type { OpeningChart, Unit } from "./schema";
import { unitHands } from "./units/hands";
import { unitOdds } from "./units/odds";
import { unitPreflop } from "./units/preflop";
import { unitTable } from "./units/table";

export const UNITS: readonly Unit[] = [unitHands, unitTable, unitPreflop, unitOdds];

export const OPENING_CHART: OpeningChart = CHART;
