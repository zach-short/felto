export const DIALS = {
  tableSeats: 6,
  stackBigBlinds: 100,

  maxLives: 5,
  lifeRegainHours: 4,
  lifeRefillGems: 20,
  devUnlimitedLives: true,
  exercisesPerLesson: 10,
  xpPerRightAnswer: 10,
  lessonsPerUnit: 5,
  bossDraw: 10,
  bossPassRight: 8,
  reviewMaxSize: 10,

  // The chest (GF-13, board item 50; amends D8's fixed 20 gems). CONDITION, from GF-13: the day
  // gems, chests or anything that leads to them can be bought, this rule is reopened with Zach
  // before the purchase ships, because a random chest that can be bought rates 9+ for loot boxes
  // (docs/incomplete/app/DESIGN.md:204-205). The odds are per cent; a tier's share is its weight
  // over the sum (game/chest-tier.ts). A change here also changes the tier of a ready chest not
  // yet opened. Zach kept these odds and gems on 2026-10-05.
  chestOdds: { common: 55, rare: 30, mythic: 12, legendary: 3 },
  chestGems: { common: 20, rare: 35, mythic: 60, legendary: 100 },

  reminderHour: 19,
  reminderMinute: 0,

  minIosVersion: "16.4",
  minAndroidApi: 24,

  soundEffects: 6,
  soundMaxSeconds: 1,

  pressScale: 0.96,
  pressDownMs: 90,
  pressReleaseMs: 220,
  pressReleaseDamping: 0.55,
  buttonEdge: 4,
  bounceScale: 1.08,
  bounceMs: 280,
  shakeDistance: 6,
  shakeSwings: 3,
  shakeMs: 240,
  sheetRiseMs: 320,
  fadeMs: 200,
  idleBobDistance: 3,
  idleBobMs: 2400,
  particleCount: 24,
  particleMs: 900,
  reducedMotionSkips: ["bounce", "shake", "tilt", "pulse", "bob", "particles", "swim", "roll", "typing", "pop"],
  flopPerfectDelayMs: 300,
  selectHaptic: "selection",
  pressHaptic: "lightImpact",
  pressSound: "tap",
  choiceEdge: 4,
  chooseLift: 3,
  liftMs: 120,
  flashOpacity: 0.35,
  flashMs: 320,
  tiltDegrees: 8,
  tiltMs: 360,
  heartDropDistance: 6,
  heartDropScale: 0.8,
  heartDropMs: 300,
  sheetRiseDamping: 1,
  progressFillMs: 300,
  selectSound: "option_select",
  heartSound: "heart_lost",

  rollMs: 600,
  typeCharMs: 30,
  popFromScale: 0.6,
  popMs: 360,
  popDamping: 0.6,
  sparkleCount: 6,
  sparkleSize: 16,
  sparklePeriodMs: 1800,
  sparkleMinScale: 0.4,
  burstDistance: 64,
  switchSlideMs: 160,
  switchHaptic: "selection",
  switchSound: "option_select",

  columnMaxWidth: 640,

  freezePriceGems: 10,
  freezeMaxHeld: 2,

  practiceXpPerRight: 5,
  practiceSetSize: 10,

  streakMilestones: [3, 7, 14, 30, 50, 100, 365],
  xpMilestones: [250, 500, 1000, 2500, 5000, 10000],
  hotStreakRun: 5,

  placementSize: 10,
  placementPassRight: 8,

  storyBackZone: 0.3,
  storyWordsPerSlide: 30,
  storySlidesPerUnit: { min: 6, max: 8 },
  dealtLessons: ["hands-3", "hands-5"],

  // gto-trainer (docs/incomplete/gto-trainer/PLAN.md section 3). The containment line of phase 4:
  // a hand the unit 3 chart opens for a seat should open at least this often at that seat's open
  // node in the key (gto/key.test.ts). solver/config.py holds the same number as
  // GTO_CHART_MIN_OPEN, the solver's copy of the plan's dial
  gtoChartMinOpen: 0.5,
  gtoBotMixMode: "sample",
  gtoPostflopMode: "runout",
  gtoGoodFrequency: 0.1,
  gtoMistakeCostBb: 0.15,
  // Zach's answer (a) of board item 41 (2026-10-16, BD-T23): two EVs this close count as equal, so
  // an action within it of the best is good at any frequency. Just above the 0.0024 bb by which the
  // second review recomputed the 5-bet call EVs (KEY-SPEC.md 10)
  gtoEqualEvBb: 0.0025,
  // KEY-SPEC.md 7.1 and 9: a node reached less often than this is one the solver never gets to, so
  // the grader shows no EV loss there. The solver's copy is REACH_FLOOR in solver/config.py
  reachFloor: 0.0001,
  gtoNeverHeldReach: 0.000001,
  gtoHandsPerSession: 10,
  gtoFreeHandsPerDay: 10,
  gtoRequiresUnit: null,
  gtoSessionsKept: 100,
} as const;
