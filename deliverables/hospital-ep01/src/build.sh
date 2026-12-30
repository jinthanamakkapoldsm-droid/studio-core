#!/bin/sh
# Bundle the 3D scene with the series model inside. Needs esbuild and three@0.188 in $1 (npm i esbuild three@0.188).
D="$(dirname "$0")"
NODE_PATH="$1/node_modules" "$1/node_modules/.bin/esbuild" "$D/world.js" --bundle --minify --format=iife --global-name=World --loader:.bin=binary --outfile="$D/../assets/world.min.js"
