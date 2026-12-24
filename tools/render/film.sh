#!/bin/bash
# Makes the films of the opening for the website. usage: film.sh <folder with 000.png ...> <output folder>
# av1 and hevc have 10 bits, so the soft backdrop shows no bands. h264 is for older devices.
set -e
IN=$1; OUT=$2; mkdir -p "$OUT"
N=$(ls "$IN" | grep -c '^[0-9]*\.png$')
TAG="-color_primaries bt709 -color_trc iec61966-2-1 -colorspace bt709 -color_range tv -an -movflags +faststart"
for way in open close; do
  rev=""; [ $way = close ] && rev="reverse,"
  for w in 1600 1120; do
    h=$((w * 9 / 16))
    sc="${rev}scale=${w}:${h}:in_range=full:out_range=tv:out_color_matrix=bt709:flags=lanczos+accurate_rnd+full_chroma_int"
    SRC="-y -v error -framerate 60 -start_number 0 -i $IN/%03d.png -frames:v $N"
    if [ $w = 1600 ]; then a=27; x=21; q=19; else a=28; x=22; q=20; fi
    [ -f "$OUT/$way-$w-av1.mp4" ] || ffmpeg $SRC -vf "$sc,format=yuv420p10le" -c:v libsvtav1 -preset 6 -crf $a -g 42 -svtav1-params "tune=0:scd=0" $TAG "$OUT/$way-$w-av1.mp4"
    [ -f "$OUT/$way-$w-hevc.mp4" ] || ffmpeg $SRC -vf "$sc,format=yuv420p10le" -c:v libx265 -preset medium -crf $x -tag:v hvc1 -x265-params "log-level=error:keyint=42:min-keyint=42:aq-mode=3:level-idc=4.1:colorprim=bt709:transfer=iec61966-2-1:colormatrix=bt709:range=limited" $TAG "$OUT/$way-$w-hevc.mp4"
    [ -f "$OUT/$way-$w-h264.mp4" ] || ffmpeg $SRC -vf "$sc:sws_dither=ed,format=yuv420p" -c:v libx264 -preset slow -crf $q -profile:v high -level 4.2 -g 42 -bf 2 -x264-params "aq-mode=3:deblock=-1,-1" $TAG "$OUT/$way-$w-h264.mp4"
  done
done
ls -la "$OUT"
