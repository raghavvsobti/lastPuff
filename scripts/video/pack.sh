#!/bin/sh
# Compresses finished renders into the app: pack.sh <folder with Day*.mp4 and Day*_poster.jpg>
set -e
cd "$(dirname "$0")/../.."
for f in "$1"/Day*.mp4; do
  n=$(basename "$f" .mp4)
  ffmpeg -v error -y -i "$f" -c:v libx264 -preset slow -crf 34 -pix_fmt yuv420p -profile:v high -level 4.0 -g 60 -bf 5 \
    -c:a aac -b:a 64k -ar 44100 -movflags +faststart "assets/videos/$n.mp4"
  ffmpeg -v error -y -i "$1/${n}_poster.jpg" -q:v 4 "assets/posters/${n}_poster.jpg"
done
