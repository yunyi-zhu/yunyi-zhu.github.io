#!/usr/bin/env bash
# Deploy to https://people.csail.mit.edu/$CSAIL_USER/
#   /            -> this React site (relative-path build)
#   /personal/   -> ../epicurean-adventures.github.io (static)
#   /<name>/      -> each entry in PROJECTS below (built, then copied)
# Usage: ./deploy-csail.sh            (prompts for your CSAIL password via ssh)
#        SKIP_UPLOAD=1 ./deploy-csail.sh   (build into build-csail/ only)
set -euo pipefail

CSAIL_USER="${CSAIL_USER:-yunyizhu}"
HOST="login.csail.mit.edu"
HERE="$(cd "$(dirname "$0")" && pwd)"
EPICUREAN="$HERE/../epicurean-adventures.github.io"
OUT="$HERE/build-csail"

# Project repos served as subfolders, matching their GitHub Pages paths
# (https://yunyi-zhu.github.io/<subfolder>/).
# Format: "subfolder|local checkout|build command (empty if none)|folder to publish"
# The build must use relative asset paths (Vite: base './').
PROJECTS=(
  "aquarium-simulator|$HERE/../fishtank|npm run build|dist"
  "woodworking|$HERE/../woodworking||."
  "tile-generation|$HERE/../tile-generation||."
)

echo "==> Building React site with relative paths"
rm -rf "$OUT"
(cd "$HERE" && PUBLIC_URL=. BUILD_PATH="$OUT" npm run build)

echo "==> Copying Epicurean Adventures into personal/"
rsync -a \
  --exclude='.git' --exclude='.env' --exclude='.claude' --exclude='.DS_Store' \
  --exclude='_originals/' --exclude='.gitignore' --exclude='README.md' \
  "$EPICUREAN/" "$OUT/personal/"

for entry in "${PROJECTS[@]}"; do
  IFS='|' read -r name repo build_cmd publish_dir <<< "$entry"
  echo "==> Building $name from $repo"
  [ -d "$repo" ] || { echo "Missing checkout: $repo" >&2; exit 1; }
  if [ -n "$build_cmd" ]; then
    (cd "$repo" && { [ -d node_modules ] || npm ci; } && $build_cmd)
  fi
  [ -f "$repo/$publish_dir/index.html" ] || { echo "No index.html in $repo/$publish_dir" >&2; exit 1; }
  rsync -a --delete \
    --exclude='.git' --exclude='.env' --exclude='.claude' --exclude='.DS_Store' \
    --exclude='.gitignore' --exclude='README.md' --exclude='.nojekyll' \
    "$repo/$publish_dir/" "$OUT/$name/"
done
find "$OUT" -name .DS_Store -delete

if [ -n "${SKIP_UPLOAD:-}" ]; then
  echo "==> SKIP_UPLOAD set, built into $OUT without uploading"
  exit 0
fi

echo "==> Uploading to $CSAIL_USER@$HOST:~/public_html/"
rsync -rlvz --exclude='.DS_Store' "$OUT/" "$CSAIL_USER@$HOST:public_html/"

echo "==> Done: https://people.csail.mit.edu/$CSAIL_USER/"
