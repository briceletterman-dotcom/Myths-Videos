#!/bin/bash
# finish.sh NAME OUT_ABS : mux raw video + mix, encode <50MB H.264/AAC
set -e
N=$1; OUT=$2; D=/home/claude/out
ffmpeg -v error -y -i $D/${N}_raw.mp4 -i $D/aud/${N}_mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 20 -maxrate 6M -bufsize 12M -pix_fmt yuv420p -profile:v high -r 30 -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$OUT"
ffprobe -v error -show_entries format=duration,size,bit_rate -of compact "$OUT"
