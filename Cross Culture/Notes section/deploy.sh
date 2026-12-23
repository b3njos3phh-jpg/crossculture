#!/usr/bin/env bash
# Rebuilds ./dist, the folder you drag onto https://app.netlify.com/drop
# Only the files the site actually needs are copied; internal notes,
# .kombai and dotfiles are left behind.
set -euo pipefail
cd "$(dirname "$0")"

mkdir -p dist
rsync -a --delete \
  --exclude 'dist' \
  --exclude 'internal' \
  --exclude '.kombai' \
  --exclude '.git' \
  --exclude '.gitignore' \
  --exclude '.DS_Store' \
  --exclude 'README.md' \
  --exclude 'deploy.sh' \
  ./ dist/

echo "dist/ rebuilt:"
ls -1 dist
echo
echo "Now drag the 'dist' folder onto https://app.netlify.com/drop"
