#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

if [[ -f .env ]]; then
  set -a
  # shellcheck disable=SC1091
  source .env
  set +a
fi

: "${QUAY_IMAGE:?Set QUAY_IMAGE in .env (copy from .env.example)}"

docker build -t "$QUAY_IMAGE" -f Dockerfile .
docker push "$QUAY_IMAGE"

echo "Published $QUAY_IMAGE"
