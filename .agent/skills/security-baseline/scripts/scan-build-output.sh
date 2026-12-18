#!/usr/bin/env bash
# Scan a production build directory for leaked secrets.
# Usage: scan-build-output.sh <build-dir> [env-file ...]
# - Looks for the VALUES of non-public variables from your .env files inside the build output.
# - Looks for well-known secret patterns.
# Prints variable NAMES and file paths only, never the secret value.
set -u
BUILD_DIR="${1:-}"
if [ -z "$BUILD_DIR" ] || [ ! -d "$BUILD_DIR" ]; then
  echo "usage: $0 <build-dir> [env-file ...]" >&2; exit 2
fi
shift
ENV_FILES=("$@")
if [ ${#ENV_FILES[@]} -eq 0 ]; then
  for f in .env .env.local .env.production .env.development; do [ -f "$f" ] && ENV_FILES+=("$f"); done
fi
PUBLIC_PREFIXES='^(NEXT_PUBLIC_|VITE_|EXPO_PUBLIC_|PUBLIC_|REACT_APP_|NUXT_PUBLIC_)'
hits=0

for f in "${ENV_FILES[@]}"; do
  [ -f "$f" ] || continue
  while IFS= read -r line || [ -n "$line" ]; do
    case "$line" in ''|\#*) continue ;; esac
    key="${line%%=*}"; val="${line#*=}"
    key="$(echo "$key" | sed 's/^export //; s/[[:space:]]//g')"
    val="${val%\"}"; val="${val#\"}"; val="${val%\'}"; val="${val#\'}"
    echo "$key" | grep -Eq "$PUBLIC_PREFIXES" && continue
    [ ${#val} -lt 8 ] && continue
    if grep -rIlF -- "$val" "$BUILD_DIR" >/tmp/scan_hits.$$ 2>/dev/null && [ -s /tmp/scan_hits.$$ ]; then
      while IFS= read -r hit; do
        echo "LEAK: value of $key (from $f) found in $hit"; hits=$((hits+1))
      done </tmp/scan_hits.$$
    fi
  done <"$f"
done
rm -f /tmp/scan_hits.$$

PATTERNS=(
  'AKIA[0-9A-Z]{16}'
  '-----BEGIN (RSA |EC |OPENSSH |)PRIVATE KEY-----'
  'sk_live_[0-9a-zA-Z]{16,}'
  'ghp_[0-9A-Za-z]{30,}'
  'xox[baprs]-[0-9A-Za-z-]{10,}'
  'eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}'
)
for p in "${PATTERNS[@]}"; do
  while IFS= read -r hit; do
    [ -n "$hit" ] && { echo "PATTERN: /$p/ matched in $hit"; hits=$((hits+1)); }
  done < <(grep -rIlE -- "$p" "$BUILD_DIR" 2>/dev/null)
done

if [ "$hits" -gt 0 ]; then
  echo "FAIL: $hits potential leak(s). Review each. (JWT-shaped matches may be intentionally public anon keys; confirm.)"
  exit 1
fi
echo "OK: no leaks found in $BUILD_DIR"
