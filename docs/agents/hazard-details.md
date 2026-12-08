# Hazard details

Moved from CLAUDE.md. The rules stay in CLAUDE.md. This file holds the evidence and history behind them.

## SVG generators

The generators overwrite every SVG under `assets/icons/` and `assets/mascots/` on each run (`tools/build_icons.py:19`, `tools/build_mascots.py:17`).

## assets/higgsfield and its siblings

The files came from a paid, non-deterministic external service. `assets/gallery.html` links all 32 files in `assets/higgsfield/` by filename.

- `assets/higgsfield-chest/`: 22 chest references, 2026-10-05, `docs/incomplete/game-feel/DESIGN.md` section 9.2.
- `assets/higgsfield-celebrations/`: 20 painted celebration heroes and finish tests, 2026-10-15, `DESIGN.md` section 10, `GF-20`. `tools/import_celebrations.py` reads them by name, so a rename breaks it.

## Preview pages

`assets/icons/preview.html` and `assets/mascots/preview.html` hold inline copies, and no script rebuilds them (`grep -n preview tools/*.py` finds nothing, 2026-10-04).

## flop.riv

`app/assets/rive/flop.riv` is exported from the Rive file in Zach's account (file 2632317), the only editable source of the rig. The repo cannot rebuild it, so a lost or damaged copy is re-exported from that file (`HANDOFF.md` step 34), never recreated here. Only `app/src/art/` imports it (rule U6).

## Commits

In a cloud session, commit and push yourself: `git add <files>`, `git commit <files> -m "..."` (short, all lowercase), then `git push`. In a local session, `git commit` and `git push` are Zach's: print the two blocks that Part 11 of the standard describes.

## Never-do-this sources

- Card SVGs into Rive: convert the rank text to outlines first, or set the font in Rive (`tools/build_icons.py:11-12`).
- Nothing ships from this repo: the app runs as a development build on simulators only, and there is no store release and no deploy (`D13`).
- The app draws the generated files where they are (`D5`).
