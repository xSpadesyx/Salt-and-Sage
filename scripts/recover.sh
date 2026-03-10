#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/home/openclaw/.openclaw/workspace/salt-and-sage"
NEXT_LOG="/tmp/salt-next.log"
CONVEX_LOG="/tmp/salt-convex.log"

check_site() {
  curl -sS -o /dev/null -w '%{http_code}' http://localhost:3001 || echo 000
}

start_convex() {
  if ! pgrep -af "convex dev" | grep -q "$APP_DIR"; then
    (cd "$APP_DIR" && nohup npx convex dev > "$CONVEX_LOG" 2>&1 &)
  fi
}

start_next() {
  if ! pgrep -af "next dev --port 3001" | grep -q "$APP_DIR"; then
    (cd "$APP_DIR" && nohup npx next dev --port 3001 --hostname 0.0.0.0 > "$NEXT_LOG" 2>&1 &)
  fi
}

restart_all() {
  pkill -f "next dev --port 3001" || true
  pkill -f "convex dev" || true
  sleep 1
  start_convex
  start_next
}

# Ensure processes exist
start_convex
start_next
sleep 2

code="$(check_site)"
if [[ "$code" != "200" ]]; then
  restart_all
  sleep 6
  code="$(check_site)"
fi

if [[ "$code" == "200" ]]; then
  echo "OK"
  exit 0
fi

echo "FAILED: site still unhealthy (HTTP $code)"
exit 2
