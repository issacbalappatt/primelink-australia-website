#!/bin/bash
# The closed and the open picture of a scene as AVIF, with exact colours: the film and the backdrop of the page must match them.
# usage: stills.sh <folder with closed.png and open.png> <output folder>
set -e
for n in closed open; do for w in 1600 2880; do
  ffmpeg -y -v error -i "$1/$n.png" -vf "scale=$w:$((w * 9 / 16)):in_range=full:out_range=full:out_color_matrix=bt601:flags=lanczos+accurate_rnd+full_chroma_int:sws_dither=ed,format=yuv420p" -frames:v 1 \
    -c:v libaom-av1 -still-picture 1 -crf 16 -b:v 0 -cpu-used 4 -color_primaries bt709 -color_trc iec61966-2-1 -colorspace smpte170m -color_range pc "$2/$n-$w.avif"
done; done
