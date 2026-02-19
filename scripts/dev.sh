#!/bin/bash
# Increase file descriptor limit to prevent EMFILE errors on macOS
ulimit -n 10240 2>/dev/null || ulimit -n 4096 2>/dev/null || true
# Use webpack instead of turbopack to avoid "too many open files" errors on macOS
cd "$(dirname "$0")/.."
exec npx next dev --hostname 127.0.0.1 --webpack
