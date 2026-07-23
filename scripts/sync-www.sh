#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="$ROOT/www"

mkdir -p "$DEST"
rsync -a --delete \
  --exclude '.gitkeep' \
  "$ROOT/"*.html "$DEST/"
rsync -a --delete "$ROOT/assets/" "$DEST/assets/"

echo "Synced site files to $DEST"
