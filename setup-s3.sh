#!/usr/bin/env bash
set -euo pipefail

# Sound Asleep — S3 Bucket Setup
# Creates a public-read S3 bucket for hosting audio files.
#
# Usage: ./setup-s3.sh <your-unique-bucket-name>

if [ $# -lt 1 ] || [ -z "$1" ]; then
  echo "Usage: ./setup-s3.sh <your-unique-bucket-name>" >&2
  echo "Example: ./setup-s3.sh sound-asleep-audio-yourname" >&2
  exit 1
fi

BUCKET="$1"
REGION="us-east-1"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "=== Creating S3 bucket: $BUCKET ==="
aws s3 mb "s3://$BUCKET" --region "$REGION"

echo "=== Disabling Block Public Access ==="
aws s3api put-public-access-block --bucket "$BUCKET" \
  --public-access-block-configuration \
  "BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false"

echo "=== Applying public-read bucket policy ==="
aws s3api put-bucket-policy --bucket "$BUCKET" --policy "$(cat <<EOF
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicReadAudio",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::$BUCKET/*"
  }]
}
EOF
)"

echo "=== Uploading audio files ==="
if [ -d "$SCRIPT_DIR/audio/output" ]; then
  aws s3 sync "$SCRIPT_DIR/audio/output/" "s3://$BUCKET/" \
    --content-type "audio/mpeg" \
    --cache-control "max-age=31536000"
  echo "=== Upload complete ==="
else
  echo "No audio/output/ directory found. Generate audio first:"
  echo "  cd audio && ./generate.sh all"
fi

echo ""
echo "=== Done ==="
echo "Bucket URL: https://$BUCKET.s3.amazonaws.com/"
echo ""
echo "Next: set AUDIO_BUCKET='$BUCKET' in lambda/constants.js (or as a Lambda env var)."
