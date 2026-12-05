#!/usr/bin/env bash
# Builds the site as GitHub Pages serves it and runs Lighthouse CI on every page.
# Thresholds and URLs live in lighthouserc.json. Reports go to .lighthouse/reports.
set -euo pipefail

cd "$(dirname "$0")/.."

NUXT_APP_BASE_URL=/work-portfolio/ npm run generate

# Serve the build under /work-portfolio/, like GitHub Pages does.
rm -rf .lighthouse
mkdir -p .lighthouse/site
cp -R .output/public .lighthouse/site/work-portfolio

status=0
npx lhci autorun || status=$?

node scripts/lighthouse-summary.mjs
exit "$status"
