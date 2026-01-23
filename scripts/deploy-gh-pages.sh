#!/usr/bin/env bash
set -euo pipefail

DEPLOY_BRANCH="${1:-gh-pages}"
BUILD_DIR="dist"
WORKTREE_DIR=".gh-pages"

if [[ -n "$(git status --porcelain)" ]]; then
  echo "Working tree is not clean; commit or stash changes before deploying." >&2
  exit 1
fi

npm run build

if [[ ! -d "$BUILD_DIR" ]]; then
  echo "Build output '$BUILD_DIR' not found." >&2
  exit 1
fi

if [[ -d "$WORKTREE_DIR" ]]; then
  rm -rf "$WORKTREE_DIR"
fi

git worktree add -B "$DEPLOY_BRANCH" "$WORKTREE_DIR"

rm -rf "$WORKTREE_DIR"/*
cp -R "$BUILD_DIR"/. "$WORKTREE_DIR"/
touch "$WORKTREE_DIR"/.nojekyll

(
  cd "$WORKTREE_DIR"
  git add .
  if git diff --cached --quiet; then
    echo "No changes to deploy."
  else
    git commit -m "Deploy"
    git push -f origin "$DEPLOY_BRANCH"
  fi
)

git worktree remove "$WORKTREE_DIR"
