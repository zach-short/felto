<!-- personal-config v0.7.0 · 2026-10-04 · config 3b46daed · standard v1.2.0 · adapted -->
# felto

> **Before writing or editing any code, read the matching code standard in full:
> `docs/conventions-python.md` for every `.py` file, `docs/conventions-typescript.md` for every
> `.ts` and `.tsx` file under `app/`. Not optional, not conditional on task size.
> If you have not read it this session, read it now.**

> **Before scoping, planning or building a feature, read `docs/AGENT-PRACTICES.md`.** It is the
> process standard. Do not ask how the flow works; it is written down.

A poker-training game. The repo is an asset pipeline (Python generators in `tools/`, standard
library only) plus an Expo React Native app in `app/` that draws and plays the generated files
from `assets/` through the `@art/*` alias. No CI. Development build on simulators only.

## The rules that get broken

- **Never hand-edit an SVG under `assets/icons/` or `assets/mascots/`.** The generators overwrite
  them on each run. Change the generator, then run it.
- **Never regenerate, rename or move a file in `assets/higgsfield/`, `assets/higgsfield-chest/`
  or `assets/higgsfield-celebrations/`.** Paid, non-deterministic source. The gallery and
  `tools/import_celebrations.py` read them by name.
- **Never trust a preview page as a picture of the current SVGs.** `assets/icons/preview.html`
  and `assets/mascots/preview.html` hold inline copies that no script rebuilds.
- **Never regenerate, rename, move or hand-edit `app/assets/rive/flop.riv`.** The repo cannot
  rebuild it. A lost copy is re-exported from Zach's Rive file 2632317 (`HANDOFF.md` step 34).
  Only `app/src/art/` imports it (rule U6).
- **Never run `git add -A` or `git add .`.** Name the exact files. Cloud session: commit and push
  yourself (`git add <files>`, `git commit <files> -m "..."`, short, all lowercase, `git push`).
  Local session: `git commit` and `git push` are Zach's. Print the two blocks that Part 11 of
  the standard describes.

## Never do this

- Never ship card SVGs into Rive with live `<text>`. Convert rank text to outlines or set the
  font in Rive.
- Never call merged work shipped. Nothing ships from this repo: no store release, no deploy (`D13`).
- Never copy an SVG under `app/`, and never let app tooling write under `assets/` (`D5`).
- Write `bun run --cwd app <script>`, never `bun --cwd app run <script>`: bun 1.2.9 prints usage
  and exits 0 without running the script, so that gate passes while checking nothing.

## Gate

The whole-repo gate (also `scripts/gate.sh` and `gateCommand` in `.personal-config.json`). A
fresh checkout runs `bun install --cwd app` first.

```bash
python3 tools/build_icons.py && python3 tools/build_mascots.py && python3 tools/build_sounds.py && python3 tools/build_lottie.py && python3 tools/build_celebrations.py && xmllint --noout assets/icons/*/*.svg assets/mascots/*/*.svg && python3 -m unittest discover -s solver -p '*_test.py' && bun run --cwd app typecheck && bun run --cwd app lint && bun run --cwd app test
```

The gate does not prove how anything looks, sounds or moves, and it rewrites generated assets in
place. After it, run `git diff --stat -- assets/icons assets/mascots assets/sounds assets/lottie assets/celebrations`:
every line is a change in the art and must be one you meant. A visual change is proven only by
looking (render the SVGs, not the preview pages). A screen needs a screenshot on the iOS
simulator and the Android emulator. A sound is proven only when Zach plays it. The gate does not
run `python3 solver/cfr.py` or rewrite `solver/data/key.json`. Detail: `docs/agents/gate-limits.md`.

## Map

`tools/` generators (never hand-edit output) · `assets/` generated art, sounds, Lottie,
celebrations, plus Higgsfield references kept as received · `app/` Expo app, code in `app/src/`
(`app/`, `screens/`, `game/`, `cards/`, `content/`, `drills/`, `storage/`, `art/`, `components/`)
· `solver/` CFR solver and tests · `docs/` standards and efforts in `docs/incomplete/`.

## Where work is written down

- `HANDOFF.md`: what is true. Environment, settled decisions, the step log. Read first.
- `PASSOFF.md`: what is next, one standalone prompt per item.

## Read when needed

| File | Question it answers |
|---|---|
| `docs/agents/hazard-details.md` | Why is each rule above a rule, with dates and sources? |
| `docs/agents/stack-and-architecture.md` | Which versions, toolchain, app layout and style? |
| `docs/agents/directory-map.md` | What belongs in each folder, and what does not? |
| `docs/agents/commands.md` | How do I run the app, view the art, serve celebrations, read the gate history? |
| `docs/agents/gate-limits.md` | What do the gates not prove, per generator and test suite? |
| `docs/README.md` | Which doc exists, and is it current? |
