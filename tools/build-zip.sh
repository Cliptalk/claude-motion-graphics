#!/usr/bin/env bash
# The Claude.ai upload: a zip whose top level is the skill folder (cliptalk-motion-graphics/SKILL.md).
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p dist && rm -f dist/cliptalk-motion-graphics.zip
(cd skills && zip -qr -X ../dist/cliptalk-motion-graphics.zip cliptalk-motion-graphics -x '*.DS_Store')
unzip -l dist/cliptalk-motion-graphics.zip | tail -1
