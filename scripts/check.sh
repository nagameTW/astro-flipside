#!/usr/bin/env bash
# Runs every check. CI and contributors run this same script.
set -euo pipefail
cd "$(dirname "$0")/.."

npm ci --no-audit --no-fund
npm run check
npm run build
# The font tests read dist/, so they run after the build.
npm test
# The demo posts use a site path that starts with the base, not a file path.
python3 scripts/check_docs.py --skip public/vendor --skip src/content
echo "check: all passed"
