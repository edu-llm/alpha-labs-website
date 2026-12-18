#!/usr/bin/env bash
# Builds the demo ("design directions") site: the main site in public/ plus designs/ served at /styles/.
# Usage: scripts/build-designs.sh [--link]
#   --link  use symlinks (for local dev, so edits show up immediately)
#   default copies files (for uploading to Cloudflare)
set -euo pipefail
cd "$(dirname "$0")/.."
out=.designs-site
rm -rf "$out"
mkdir -p "$out"
if [[ "${1:-}" == "--link" ]]; then
  for f in public/* public/.assetsignore; do [[ -e "$f" ]] && ln -s "../$f" "$out/$(basename "$f")"; done
  ln -s ../designs "$out/styles"
else
  cp -R public/. "$out/"
  cp -R designs "$out/styles"
fi
echo "Built $out"
