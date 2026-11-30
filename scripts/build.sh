#!/bin/sh
set -eu
rm -rf dist
mkdir dist
cp index.html english.html style.css tamil.css site.js dist/
cp -R assets dist/
test -s dist/index.html
