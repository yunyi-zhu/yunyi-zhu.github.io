#!/usr/bin/env bash
# Deploy to https://people.csail.mit.edu/$CSAIL_USER/
#   /            -> this React site (relative-path build)
#   /personal/   -> ../epicurean-adventures.github.io (static)
# Usage: ./deploy-csail.sh            (prompts for your CSAIL password via ssh)
set -euo pipefail

CSAIL_USER="${CSAIL_USER:-yunyizhu}"
HOST="login.csail.mit.edu"
HERE="$(cd "$(dirname "$0")" && pwd)"
EPICUREAN="$HERE/../epicurean-adventures.github.io"
OUT="$HERE/build-csail"

echo "==> Building React site with relative paths"
rm -rf "$OUT"
(cd "$HERE" && PUBLIC_URL=. BUILD_PATH="$OUT" npm run build)

echo "==> Copying Epicurean Adventures into personal/"
rsync -a \
  --exclude='.git' --exclude='.env' --exclude='.claude' --exclude='.DS_Store' \
  --exclude='_originals/' --exclude='.gitignore' --exclude='README.md' \
  "$EPICUREAN/" "$OUT/personal/"
find "$OUT" -name .DS_Store -delete

echo "==> Uploading to $CSAIL_USER@$HOST:~/public_html/"
rsync -rlvz --exclude='.DS_Store' "$OUT/" "$CSAIL_USER@$HOST:public_html/"

echo "==> Done: https://people.csail.mit.edu/$CSAIL_USER/"
