#!/usr/bin/env bash
# Deploy Android release to Google Play via Fastlane
set -euo pipefail

echo "Building Android release bundle..."
cd android
./gradlew bundleRelease

echo "Uploading to Play Console via Fastlane..."
cd ..
fastlane android deploy

echo "Android deployment complete."
