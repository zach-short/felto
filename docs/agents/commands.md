# Commands and gate history

Moved from CLAUDE.md. The one-line whole-repo gate stays in CLAUDE.md. Read this for run, view and serve commands and the gate's run history.

## Commands

The whole-repo gate, also `gateCommand` in `.personal-config.json`: the Python gate, then
solver tests (`unittest`, 33 tests, board item 38), then the app gate (typecheck, lint, vitest).
Run 2026-10-06 from the repo root as one command, exit 0. Earlier on 2026-10-15 it exited 1 with
`python3` 3.15.0 before numpy was installed for it, and exited 0 with `python3.14` in its place
(`HANDOFF.md` step 55). Run 2026-10-15 as written, with `python3` 3.15.0 and numpy 2.5.4: exit 0
(`HANDOFF.md` step 56). `scripts/gate.sh` runs the same steps in the same order as this line:

```bash
python3 tools/build_icons.py && python3 tools/build_mascots.py && python3 tools/build_sounds.py && python3 tools/build_lottie.py && python3 tools/build_celebrations.py && xmllint --noout assets/icons/*/*.svg assets/mascots/*/*.svg && python3 -m unittest discover -s solver -p '*_test.py' && bun run --cwd app typecheck && bun run --cwd app lint && bun run --cwd app test
```

A fresh checkout runs `bun install --cwd app` first. To build and open the app (a development
build; Android needs `ANDROID_HOME=~/Library/Android/sdk` and Java 17):

```bash
bun run --cwd app ios
JAVA_HOME=$(/usr/libexec/java_home -v 17) ANDROID_HOME=~/Library/Android/sdk bun run --cwd app android
```

To view the art, open a page in a browser:

```bash
open assets/gallery.html
```

To watch the celebrations, serve the `assets` folder, because the page reads the `.lottie` files
over http and a `file://` page cannot. Then open `http://localhost:8781/celebrations/preview.html`.
The server `art` in `.claude/launch.json` runs the same command:

```bash
python3 -m http.server 8781 --directory assets
```

