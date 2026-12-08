# Stack and architecture

Moved from CLAUDE.md. Read when a task needs versions, the toolchain or the shape of the repo.

## Stack

- Python 3, standard library only (`math`, `os`; the sound generator adds `struct` and `wave`,
  2026-10-05; the Lottie generator adds `json`, board item 49; the celebration importer adds
  `struct` and `zlib` and the celebration generator `json`, `struct` and `zipfile`, board item 61,
  `tools/import_celebrations.py:22-25`, `tools/build_celebrations.py:55-59`). Verified on Python
  3.14.6 at `/opt/homebrew/bin/python3`, 2026-10-04. Since 2026-10-15 `python3` is 3.15.0:
  Homebrew moved the link that day (`ls -la /opt/homebrew/bin/python3`, dated 15:22). It had no
  numpy at first, so the whole-repo gate as written exited 1 at the solver tests, and step 55 ran
  it with `python3.14` (3.14.8, numpy 2.4.3) in its place. Later that day numpy 2.5.4 was
  installed for 3.15.0 as a pip wheel (numpy 2.4.3 has no wheel for 3.15), and the gate passes
  as written with `python3` (`HANDOFF.md` step 56).
- `xmllint` (libxml 20913, `/usr/bin/xmllint`) to check SVG well-formedness.
- The app in `app/` (2026-10-05, board item 7): Expo SDK 57 (`expo` 57.0.26, React Native
  0.86.3, React 19.2.3), expo-router with routes in `app/src/app/`, a development build
  (`expo-dev-client`), TypeScript ~6.0.3 strict, bun 1.2.9 with `app/package.json` and
  `app/bun.lock` (no manifest at the root), vitest 4.1 in a node environment, `expo lint` with
  `eslint-config-expo/flat` and no formatter. SVG files are components through
  `app/svg-transformer.js` (SVGr, SVGO off). Versions: `app/bun.lock`.
- No CI. The Python side has no linter. `solver/` has `unittest` tests, in the whole-repo gate
  since board item 38 (2026-10-06); `tools/` has no tests.
- Rive is the intended animation tool for these assets (`tools/build_icons.py:12`). Flop has a rig,
  played by `rive-react-native` 9.8.5 (`app/package.json`, board item 34).
- Particle effects are Lottie files from `tools/build_lottie.py`, played by `lottie-react-native`
  7.3.8 (`app/package.json`, board item 49, game-feel `GF-15`). It is native code, so a
  development build made before that merge (board item 59) must be rebuilt.
- Celebrations are dotLottie files from `tools/build_celebrations.py`, built around painted
  Higgsfield heroes that `tools/import_celebrations.py` shrinks, and played by the same
  `lottie-react-native` (board item 61, game-feel `GF-20` to `GF-23`). `lottie` is in Metro's
  `assetExts` (`app/metro.config.js`).

## Architecture

- The repo is an asset pipeline and an app. Two generators write SVGs, one writes sounds, one
  writes Lottie effects, one writes the celebrations around painted Higgsfield art that an import
  tool shrinks first, four HTML pages display the art, and the Expo app in `app/` draws and plays
  the same files from `../assets` through the `@art/*` alias (BD-6, BD-7 in
  `docs/incomplete/app/PLAN.md`). Only `app/src/art/` imports an SVG, a WAV, a Lottie file, a
  celebration or the Rive file (rule U6).
- The app, built 2026-10-05 (board items 7 to 20): three tabs (Learn, Practice, Profile) under a
  custom tab bar (`app/src/components/tab-bar/`, board item 52 part A) and full-screen session routes under `app/src/app/` (lesson, boss, review, chest, practice set,
  onboarding with a placement check), each route a thin render of a screen in `app/src/screens/`.
  Pure game rules are in `app/src/game/`, the evaluator in `app/src/cards/`, the four units and
  the preflop chart in `app/src/content/`, the random dealers in `app/src/drills/`, the one data
  module in `app/src/storage/` and the reminder in `app/src/reminder/`. The development routes
  `/dev/art`, `/dev/kit`, `/dev/fixture/<name>` and `/dev/reminders` also exist. The game kit of
  custom controls is in `app/src/components/kit/` (board item 46). It runs as a development
  build only. `HANDOFF.md` has the code map.
- The assets point at a game about poker: playing cards, chips, a lesson path with locked,
  current and boss nodes, a streak flame, XP, lives, gems and a chest in four tiers (common,
  rare, mythic, legendary), each closed and open (`tools/build_icons.py:659-672`, `main()`), and three mascots, fish, squid and shark, each in six poses
  (`tools/build_mascots.py:336-337`).
- The generated SVGs are deterministic. A rebuild in a scratch copy on 2026-10-04 was
  byte-identical to the files on disk (`diff -rq`).
- The style comes from the approved Higgsfield reference: no outlines, solid fills, a darker
  extrusion down and right, a hard pale shadow, one gloss highlight (`tools/build_icons.py:4-6`).

