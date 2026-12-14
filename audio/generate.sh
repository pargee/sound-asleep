#!/usr/bin/env bash
set -euo pipefail

# Sound Asleep — Audio Generation Script
# Generates noise files and processes nature sound recordings into 1hr 192kbps MP3s.
#
# Usage:
#   ./generate.sh noise       # Generate brown/white/pink noise + fan
#   ./generate.sh nature      # Process nature recordings from audio/source/
#   ./generate.sh all         # Both

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
OUTPUT_DIR="$SCRIPT_DIR/output"
SOURCE_DIR="$SCRIPT_DIR/source"
DURATION=3600
BITRATE="192k"
SAMPLE_RATE=44100

mkdir -p "$OUTPUT_DIR"

generate_noise() {
  echo "=== Generating noise files ==="

  echo "  Brown noise..."
  ffmpeg -y -f lavfi -i "anoisesrc=c=brown:d=$DURATION:s=$SAMPLE_RATE" \
    -af "loudnorm=I=-23:TP=-2:LRA=7" \
    -c:a libmp3lame -b:a "$BITRATE" "$OUTPUT_DIR/brown-noise.mp3"

  echo "  White noise..."
  ffmpeg -y -f lavfi -i "anoisesrc=c=white:d=$DURATION:s=$SAMPLE_RATE" \
    -af "loudnorm=I=-23:TP=-2:LRA=7" \
    -c:a libmp3lame -b:a "$BITRATE" "$OUTPUT_DIR/white-noise.mp3"

  echo "  Pink noise..."
  ffmpeg -y -f lavfi -i "anoisesrc=c=pink:d=$DURATION:s=$SAMPLE_RATE" \
    -af "loudnorm=I=-23:TP=-2:LRA=7" \
    -c:a libmp3lame -b:a "$BITRATE" "$OUTPUT_DIR/pink-noise.mp3"

  echo "  Fan noise (brown noise + lowpass 500Hz)..."
  ffmpeg -y -f lavfi -i "anoisesrc=c=brown:d=$DURATION:s=$SAMPLE_RATE" \
    -af "lowpass=f=500,loudnorm=I=-23:TP=-2:LRA=7" \
    -c:a libmp3lame -b:a "$BITRATE" "$OUTPUT_DIR/fan.mp3"

  echo "=== Noise generation complete ==="
}

process_nature() {
  echo "=== Processing nature recordings ==="
  echo "    Source dir: $SOURCE_DIR"

  if [ ! -d "$SOURCE_DIR" ]; then
    echo "ERROR: Source directory not found: $SOURCE_DIR"
    echo "Download nature recordings first — see audio/README.md"
    exit 1
  fi

  for sound in rain ocean forest creek thunderstorm; do
    src=$(find "$SOURCE_DIR" -maxdepth 1 -iname "${sound}.*" -print -quit 2>/dev/null)
    if [ -z "$src" ]; then
      echo "  SKIP: No source file found for '$sound' (expected $SOURCE_DIR/${sound}.*)"
      continue
    fi

    # Get source duration in seconds
    src_duration=$(ffprobe -v error -show_entries format=duration \
      -of default=noprint_wrappers=1:nokey=1 "$src" | cut -d. -f1)

    if [ -z "$src_duration" ] || [ "$src_duration" -eq 0 ]; then
      echo "  SKIP: Could not determine duration for $src"
      continue
    fi

    # Calculate loop count needed to reach 1 hour
    loops=$(( (DURATION / src_duration) + 1 ))

    echo "  $sound (source: ${src_duration}s, loops: $loops)..."
    ffmpeg -y -stream_loop "$loops" -i "$src" \
      -t "$DURATION" \
      -af "loudnorm=I=-23:TP=-2:LRA=7" \
      -c:a libmp3lame -b:a "$BITRATE" \
      "$OUTPUT_DIR/${sound}.mp3"
  done

  echo "=== Nature processing complete ==="
}

case "${1:-all}" in
  noise)  generate_noise ;;
  nature) process_nature ;;
  all)    generate_noise; process_nature ;;
  *)
    echo "Usage: $0 {noise|nature|all}"
    exit 1
    ;;
esac

echo ""
echo "Output files:"
ls -lh "$OUTPUT_DIR"/*.mp3 2>/dev/null || echo "  (none)"
