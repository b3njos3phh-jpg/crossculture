#!/usr/bin/env bash
# Publish the site: commit every change and push to GitHub.
# Netlify watches the repo, so this one command updates the live website.
#
#   ./publish.sh                     -> auto message with the date and time
#   ./publish.sh "New product photos" -> your own message
#
set -euo pipefail
cd "$(dirname "$0")/.."   # repo root: "Cross Culture/"

msg="${1:-Update site $(date '+%Y-%m-%d %H:%M')}"

git add -A
if git diff --cached --quiet; then
  echo "Nothing changed. The live site is already up to date."
  exit 0
fi

git commit -m "$msg"

if ! git push -u origin main; then
  echo
  echo "Commit saved locally, but the push failed."
  echo "Fix your GitHub sign-in once (see README, First-time setup) and run this again."
  exit 1
fi

echo
echo "Pushed. Netlify rebuilds in about 30 seconds."
