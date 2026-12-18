#!/usr/bin/env bash
# Publishes the demo site to the Cloudflare preview alias (does NOT touch the live site):
#   https://designs-alphalabs-ai.alpha-labs-website.workers.dev/styles/
set -euo pipefail
cd "$(dirname "$0")/.."
scripts/build-designs.sh
npx wrangler versions upload --assets .designs-site --preview-alias designs --message "Design preview $(git rev-parse --short HEAD)"
rm -rf .designs-site
