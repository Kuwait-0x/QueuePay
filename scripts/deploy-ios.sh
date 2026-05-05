#!/usr/bin/env bash
# Deploy iOS release to App Store via Fastlane (macOS only)
set -euo pipefail

if [[ "$(uname)" != "Darwin" ]]; then
  echo "iOS deployment requires macOS." >&2
  exit 1
fi

echo "Building iOS release archive via Fastlane..."
fastlane ios deploy

echo "iOS deployment complete."
