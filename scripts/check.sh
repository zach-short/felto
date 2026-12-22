#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
bun run --cwd app typecheck
bun run --cwd app lint
bun run --cwd app test
