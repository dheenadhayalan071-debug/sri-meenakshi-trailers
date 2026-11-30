#!/bin/sh
set -eu
rm -rf dist
mkdir dist
cp index.html english.html style.css tamil.css site.js dist/
cp -R assets dist/
test -s dist/index.html

# Ship layout styles with each HTML response so stale or failed CSS requests
# cannot leave the page half-styled after a deployment.
for page in index.html english.html; do
  awk '
    {
      if ($0 ~ /<link rel="stylesheet" href="style.css">/) {
        sub(/<link rel="stylesheet" href="style.css"><link rel="stylesheet" href="tamil.css">/, "\n<style>")
        split($0, halves, /\n<style>/)
        print halves[1] "<style>"
        while ((getline line < "style.css") > 0) print line
        while ((getline line < "tamil.css") > 0) print line
        print "</style>" halves[2]
      } else print
    }' "$page" > "dist/$page"
done
