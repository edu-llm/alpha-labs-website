#!/usr/bin/env bash
# Local preview of the demo site (main site + /styles/ gallery) at http://localhost:8788
set -euo pipefail
cd "$(dirname "$0")/.."
scripts/build-designs.sh --link
exec npx wrangler dev --assets .designs-site --port "${PORT:-8788}"
