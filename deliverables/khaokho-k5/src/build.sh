#!/bin/sh
# Bundle the 3D scene. Needs esbuild and three (npm i esbuild three@0.188) in $1.
NODE_PATH="$1/node_modules" "$1/node_modules/.bin/esbuild" "$(dirname "$0")/terrain.js" --bundle --minify --format=iife --global-name=Terrain --outfile="$(dirname "$0")/../assets/terrain.min.js"
