#!/bin/sh
set -eu
rm -rf dist
mkdir dist
cp index.html style.css site.js dist/
cp -R assets dist/
test -s dist/index.html
