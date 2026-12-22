#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8  # CocoaPods crashes without a UTF-8 locale
exec bun run --cwd app ios -- --device "${SIM:-iPhone 17 Pro}"
