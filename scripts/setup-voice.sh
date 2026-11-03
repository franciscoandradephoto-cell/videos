#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p .cache/tts
archive=.cache/tts/kokoro.tar.bz2
if [ ! -f .cache/tts/kokoro-multi-lang-v1_0/voices.bin ]; then
  if [ ! -f "$archive" ]; then
    curl --fail --location --show-error --output "$archive.part" https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_0.tar.bz2
    mv "$archive.part" "$archive"
  fi
  printf '%s  %s\n' '60703707bc05ccd48d60e1eb723f38b07d6e474795a0b6a588d7220400e0f7a4' "$archive" | sha256sum --check --status
  tar -xjf "$archive" -C .cache/tts
fi
python3 -m venv .cache/tts/venv
.cache/tts/venv/bin/python -m pip install -r scripts/requirements-voice.txt
