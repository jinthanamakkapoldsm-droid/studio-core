#!/bin/sh
# Bundle an episode's 3D scene. Run in the episode folder: sh ../hospital-series/engine/build.sh <folder with node_modules: esbuild, three@0.188>
D="$(cd "$(dirname "$0")" && pwd)"
NODE_PATH="$1/node_modules" "$1/node_modules/.bin/esbuild" "$D/world.js" --bundle --minify --format=iife --global-name=World --loader:.bin=binary --alias:story="$PWD/src/story.js" --outfile=assets/world.min.js
