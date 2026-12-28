#!/bin/sh
# Regenerates the diagnostic samples (30 s, 720p30, testsrc frame counter + 440 Hz tone).
set -e
SRC="-f lavfi -i testsrc=size=1280x720:rate=30 -f lavfi -i sine=frequency=440:sample_rate=48000 -t 30"
ffmpeg -y $SRC -c:v libx264 -profile:v main -pix_fmt yuv420p -c:a aac -movflags +faststart sample-h264.mp4
ffmpeg -y $SRC -c:v libvpx-vp9 -b:v 1M -pix_fmt yuv420p -c:a libopus sample-vp9.webm
