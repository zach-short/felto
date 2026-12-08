# Directory map

Moved from CLAUDE.md. Read before adding, moving or deleting a file.


| Path | Belongs here | Does not |
|---|---|---|
| `tools/` | The SVG generators, the sound generator, the Lottie generator, the celebration generator, the celebration import tool and their shared module | Generated output |
| `assets/icons/{cards,chips,path,ui}/` | Output of `build_icons.py` (88 SVGs) | Hand edits |
| `assets/mascots/{fish,squid,shark}/` | Output of `build_mascots.py` (18 SVGs) | Hand edits |
| `assets/sounds/` | Output of `build_sounds.py` (12 WAV files, 16-bit mono, 44,100 Hz) | Hand edits, recorded audio |
| `assets/lottie/` | Output of `build_lottie.py` (6 Lottie JSON files, 60 frames a second) | Hand edits, downloaded animations |
| `assets/higgsfield/` | Reference art from Higgsfield (19 PNG, 13 SVG), kept as received | Renamed or regenerated files |
| `assets/higgsfield-chest/` | Chest reference art from Higgsfield (22 PNG, 2026-10-05), kept as received | Renamed or regenerated files, anything a script reads |
| `assets/higgsfield-celebrations/` | Celebration hero art from Higgsfield (20 PNG, 1024 by 1024, 2026-10-15), kept as received | Renamed, moved or regenerated files, anything a script writes (`tools/import_celebrations.py` reads them) |
| `assets/celebrations/` | Output of `build_celebrations.py` (18 `.lottie` files) and, in `art/`, of `import_celebrations.py` (18 PNG); `preview.html`, which plays the real files | Hand edits, downloaded animations |
| `assets/gallery.html`, `assets/*/preview.html` | Pages to view the art in a browser | Anything a script reads |
| `app/` | The Expo app: config at its root, code in `app/src/` (286 TypeScript files and 103 test files, `find app/src`, 2026-10-05), the rank font in `app/assets/fonts/` | A copy of any SVG, WAV, Lottie or celebration file; generated `ios/`, `android/`, `.expo/` (gitignored) |
| `docs/` | The docs index (`docs/README.md`), the process standard, the Python and TypeScript code standards, and the effort folders `docs/incomplete/app/` (design, plan, runtime pass) and `docs/incomplete/autopilot-2026-10-05/` (that run's record) | Generated assets |

