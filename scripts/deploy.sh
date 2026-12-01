#!/usr/bin/env sh
set -e

npm run build
cd dist
rm -rf .git
git init -b gh-pages
git add -A
git commit -m "Deploy to GitHub Pages"
git push -f https://github.com/wittehsieh/tarot-app.git gh-pages
rm -rf .git
