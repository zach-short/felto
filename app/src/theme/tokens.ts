export type ColourName =
  | "page"
  | "text"
  | "textMuted"
  | "artShadow"
  | "artTrack"
  | "accent"
  | "ringArc"
  | "surface"
  | "line"
  | "right"
  | "rightSoft"
  | "wrong"
  | "wrongSoft"
  | "button"
  | "buttonEdge"
  | "buttonInk"
  | "buttonOff"
  | "buttonOffEdge"
  | "buttonOffInk"
  | "unitHands"
  | "unitTable"
  | "unitPreflop"
  | "unitOdds"
  | "momentFinish"
  | "momentChest"
  | "momentBossPass"
  | "momentBossFail"
  | "toneGold"
  | "toneGoldEdge"
  | "toneGreen"
  | "toneGreenEdge"
  | "toneBlue"
  | "toneBlueEdge"
  | "toneRed"
  | "toneRedEdge"
  | "tonePurple"
  | "tonePurpleEdge"
  | "inkOnTone"
  | "inkOnPale"
  | "inkOnDeep"
  | "gameTextFill"
  | "bubbleKey"
  | "scrim"
  | "popoverButton"
  | "popoverButtonEdge"
  | "switchKnob"
  | "felt"
  | "feltRail"
  | "inkOnFelt";

export type Scheme = "light" | "dark";

export const COLOURS: Record<Scheme, Record<ColourName, string>> = {
  light: {
    page: "#F4F5FA",
    text: "#1B1B24",
    textMuted: "#5C6178",
    artShadow: "#C9CDE2",
    artTrack: "#DDE1EC",
    accent: "#2F7BF0",
    ringArc: "#FFC83A",
    surface: "#FFFFFF",
    line: "#D8DCE8",
    right: "#1E9E5A",
    rightSoft: "#E3F6EA",
    wrong: "#D9443B",
    wrongSoft: "#FCE6E4",
    button: "#2F7BF0",
    buttonEdge: "#0F47B8",
    buttonInk: "#FFFFFF",
    buttonOff: "#DADFEA", // the locked node's face, tools/build_icons.py:250
    buttonOffEdge: "#A4ACC0",
    buttonOffInk: "#5C6178",
    unitHands: "#2F7BF0",
    unitTable: "#22B573",
    unitPreflop: "#E8252F",
    unitOdds: "#8A5BFF",
    momentFinish: "#22B573",
    momentChest: "#FFC83A",
    momentBossPass: "#8A5BFF",
    momentBossFail: "#3A4152", // the black chip, quiet on purpose, tools/build_icons.py:38
    toneGold: "#FFC83A",
    toneGoldEdge: "#C98F00",
    toneGreen: "#22B573",
    toneGreenEdge: "#0E7A4B",
    toneBlue: "#2F7BF0",
    toneBlueEdge: "#0F47B8",
    toneRed: "#E8252F",
    toneRedEdge: "#8E0F1A",
    tonePurple: "#8A5BFF",
    tonePurpleEdge: "#4F2FC4",
    inkOnTone: "#FBF4EA",
    inkOnPale: "#1B1B24",
    inkOnDeep: "#FBF4EA",
    gameTextFill: "#FBF4EA",
    bubbleKey: "#4F2FC4",
    scrim: "#1B1B2473",
    popoverButton: "#FFFFFF",
    popoverButtonEdge: "#C9CDE2",
    switchKnob: "#FFFFFF",
    felt: "#0E7A4B",
    feltRail: "#0A5C38",
    inkOnFelt: "#FBF4EA",
  },
  dark: {
    page: "#141824",
    text: "#FBF4EA",
    textMuted: "#A3A8BE",
    artShadow: "#0A0D16",
    artTrack: "#2A3042",
    accent: "#5B9BFF",
    ringArc: "#FFC83A",
    surface: "#1E2333",
    line: "#2E3447",
    right: "#4CD38A",
    rightSoft: "#173526",
    wrong: "#FF6B61",
    wrongSoft: "#3D1F22",
    button: "#5A98F5",
    buttonEdge: "#0F47B8",
    buttonInk: "#141824",
    buttonOff: "#2E3447",
    buttonOffEdge: "#1B1F2B",
    buttonOffInk: "#A3A8BE",
    unitHands: "#5A98F5",
    unitTable: "#45CC8F",
    unitPreflop: "#F0414A",
    unitOdds: "#A583FF",
    momentFinish: "#0E7A4B",
    momentChest: "#C98F00",
    momentBossPass: "#4F2FC4",
    momentBossFail: "#1B1F2B",
    toneGold: "#FFD968",
    toneGoldEdge: "#C98F00",
    toneGreen: "#45CC8F",
    toneGreenEdge: "#0E7A4B",
    toneBlue: "#5A98F5",
    toneBlueEdge: "#0F47B8",
    toneRed: "#F0414A",
    toneRedEdge: "#8E0F1A",
    tonePurple: "#A583FF",
    tonePurpleEdge: "#4F2FC4",
    inkOnTone: "#141824",
    inkOnPale: "#141824",
    inkOnDeep: "#FBF4EA",
    gameTextFill: "#FBF4EA",
    bubbleKey: "#A583FF",
    scrim: "#000000A6",
    popoverButton: "#FFFFFF",
    popoverButtonEdge: "#C9CDE2",
    switchKnob: "#FBF4EA",
    felt: "#0B5E3A",
    feltRail: "#073D26",
    inkOnFelt: "#FBF4EA",
  },
};

export const SPACE = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const TYPE = {
  title: 28,
  heading: 20,
  body: 17,
  stat: 17,
  caption: 13,
} as const;

export const LINE_HEIGHT = {
  body: TYPE.body * 1.35,
} as const;

export const RADIUS = {
  md: 14,
} as const;

export const BUTTON_HEIGHT = 52;

export const PROGRESS_HEIGHT = 14;
export const SHEET_RADIUS = 24;

export const OPACITY = {
  faded: 0.35,
  pressed: 0.7,
} as const;

export const ART_SCALE = {
  card: 0.3,
  node: 0.42,
  mascot: 0.5,
  icon: 0.16,
  pathNode: 0.3,
  pathSwing: 0.2,
  pathMascot: 0.3,
  chest: 0.11,
  statIcon: 0.075,
  tabIcon: 0.085,
  lessonCard: 0.2,
  lessonMascot: 0.2,
  sheetMascot: 0.28,
  finishMascot: 0.45,
  finishIcon: 0.09,
  chestReveal: 0.42,
  gemReveal: 0.2,
  chestMascot: 0.3,
  livesMascot: 0.28,
  practiceIcon: 0.1,
  welcomeMascot: 0.55,
  castMascot: 0.26,
  celebration: 0.8,
  sheetCelebration: 0.5,
} as const;

export const CARD_GAP = 6;
export const CHOICE_BORDER = 2;
export const TILE_BORDER = 1;
export const TILE_MIN_WIDTH = 64;

export const MIN_STAT_ICON = 24;

export const MIN_TAB_ICON = 28;

export const GAME_TEXT = {
  small: { size: 28, outline: 3, depth: 3 },
  medium: { size: 44, outline: 4, depth: 5 },
  large: { size: 72, outline: 6, depth: 7 },
} as const;

export type GameSize = keyof typeof GAME_TEXT;

export const GAME_FONT = "FeltoRank";

export type Tone = "gold" | "green" | "blue" | "red" | "purple";

type TonePaint = { face: ColourName; edge: ColourName; ink: ColourName; label: ColourName };

export const TONES: Record<Tone, TonePaint> = {
  gold: { face: "toneGold", edge: "toneGoldEdge", ink: "inkOnPale", label: "inkOnPale" },
  green: { face: "toneGreen", edge: "toneGreenEdge", ink: "inkOnPale", label: "toneGreenEdge" },
  blue: { face: "toneBlue", edge: "toneBlueEdge", ink: "inkOnTone", label: "toneBlueEdge" },
  red: { face: "toneRed", edge: "toneRedEdge", ink: "inkOnTone", label: "toneRedEdge" },
  purple: { face: "tonePurple", edge: "tonePurpleEdge", ink: "inkOnTone", label: "tonePurpleEdge" },
};

export const TAG_PAINT: Record<Tone, { face: ColourName; ink: ColourName }> = {
  gold: { face: "toneGold", ink: "inkOnPale" },
  green: { face: "toneGreen", ink: "inkOnPale" },
  blue: { face: "toneBlueEdge", ink: "inkOnDeep" },
  red: { face: "toneRedEdge", ink: "inkOnDeep" },
  purple: { face: "tonePurpleEdge", ink: "inkOnDeep" },
};

export const KIT = {
  border: 2,
  tail: 14,
  arrow: 16,
  cardEdge: 4,
  pillRadius: 999,
  switchWidth: 56,
  switchHeight: 32,
  switchKnob: 24,
  switchEdge: 3,
  popoverMaxWidth: 340,
  dialogMaxWidth: 420,
  numberLine: 1.25,
} as const;

export const TABLE = {
  feltHeight: 0.98,
  feltInset: { x: "4%", y: "8%" },
  places: [
    { x: 0.5, y: 0.9 },
    { x: 0.14, y: 0.7 },
    { x: 0.14, y: 0.27 },
    { x: 0.5, y: 0.13 },
    { x: 0.86, y: 0.27 },
    { x: 0.86, y: 0.7 },
  ],
  centre: { x: 0.5, y: 0.5 },
  betShare: 0.55,
  seatWidth: 0.25,
  seatMascot: 0.16,
  boardCard: 0.09,
  shownCard: 0.09,
  playerCard: 0.19,
  marker: 0.05,
  betChip: 0.045,
  potChip: 0.065,
  railWidth: 6,
} as const;

export const GTO_SESSION = {
  reviewMaxHeight: 0.62,
  summaryCard: 0.16,
} as const;
