# What the gates do not prove

Moved from CLAUDE.md. Read before you report a change as verified.

**What the gates do not prove.**

- A generator that exits 0 and prints its `wrote ...` line proves only that files were written.
  Nothing checks how they look. Each generator prints a count taken from its writes
  (`tools/build_icons.py:673`, `tools/build_mascots.py:345`, `tools/build_sounds.py:296`,
  `tools/build_lottie.py:503`, `tools/build_celebrations.py:604`), so a skipped write shows as a
  short count.
- The sound generator's run line (12) proves only that twelve WAV files were written, none longer
  than its ceiling: one second for the six of `D15`, 0.6 s for the six of `GF-5`
  (`tools/build_sounds.py:282-289` stops the run otherwise). An agent cannot hear them: a sound
  is proven only when Zach plays it (`afplay assets/sounds/<name>.wav`) and approves it.
- The Lottie generator's run line (6) proves only that six JSON files were written, each under
  1.5 s (`tools/build_lottie.py:490-496` stops the run otherwise). Nothing checks how an effect
  looks or moves: it is proven only by watching it play on `/dev/art`.
- The celebration generator's run line (18) proves only that eighteen `.lottie` archives were
  written, each under 2.5 s (`tools/build_celebrations.py:567-573` stops the run otherwise).
  `app/src/art/celebration-files.test.ts` checks their shape, not how they look or move: a
  celebration is proven only by watching it play on `/dev/art`. The gate does not run
  `tools/import_celebrations.py`, which shrinks the painted art into `assets/celebrations/art/`.
- `xmllint --noout` proves the SVG is well-formed XML, not that it draws the right shape.
- The solver tests (`python3 -m unittest discover -s solver -p '*_test.py'`, 33 tests, about
  25 s, most of it the Monte Carlo check of the equity table) prove hand-worked leaf payoffs, the
  node ids, the spec hash, a toy tree with a known equilibrium, the fold chain on hand-made parts
  and the key file's shape. They do not prove the acceptance bands of
  `docs/incomplete/gto-trainer/KEY-SPEC.md` 8.2: those are proven by `python3 solver/cfr.py`
  (about 105 s on a quiet Mac), which the gate does not run, and recorded in `KEY-SPEC.md` 8.5.
  The gate does not rewrite `solver/data/key.json` either: after a solver change, run
  `python3 solver/cfr.py` and read `git diff --stat -- solver/data`; a line there is a change in
  the key, and it must be one you meant. The suite needs numpy (2.5.4 at
  `/opt/homebrew/bin/python3`, Python 3.15.0, since 2026-10-15; 2.4.3 on Python 3.14 before;
  rule M4 of `docs/conventions-python.md`); the fresh-checkout recipe in
  `docs/AGENT-PRACTICES.md` Part 6 checks for it. Step 56 of `HANDOFF.md` did not run
  `python3 solver/cfr.py` with numpy 2.5.4, because Zach chose on 2026-10-15 not to prove the
  key byte-identical there. So the first run after a solver change can show a key diff that
  comes from the new numpy. To tell the two apart, first run `cfr.py` in a scratch copy of the
  commit before the change, with the same numpy, and compare against that.
- The gate rewrites the generated SVGs, WAVs and Lottie files in place. After the first commit, run
  `git diff --stat -- assets/icons assets/mascots assets/sounds assets/lottie assets/celebrations`
  after the gate: any line there is a change in the art, the sound, an effect or a celebration,
  and it must be one you meant.
- A visual change is proven only by looking at it. Render the SVG files themselves, not the
  preview pages.
- Write `bun run --cwd app <script>`, never `bun --cwd app run <script>`. With bun 1.2.9 the
  second form prints bun's usage and exits 0 without running the script, so a gate written
  that way passes while checking nothing (found 2026-10-05).
- The app gate proves types, lint and the pure-logic tests. It cannot see a screen: a screen
  is proven by a screenshot on the iOS simulator and the Android emulator.

