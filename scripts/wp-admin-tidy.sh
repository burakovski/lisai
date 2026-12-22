#!/usr/bin/env bash
# Dismiss clutter on local WP: stock plugins, Belpost plugin, Action Scheduler.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

wpcli() {
  docker compose --profile cli run --rm wpcli "$@"
}

docker compose up -d wordpress

wpcli plugin delete akismet 2>/dev/null || true
wpcli plugin delete hello 2>/dev/null || true
wpcli plugin activate lisay-belpost-world 2>/dev/null || true
wpcli option update woocommerce_force_ssl_checkout no 2>/dev/null || true
wpcli action-scheduler run --hooks= --batch-size=50 2>/dev/null || true

echo "Admin tidy done. Reload wp-admin."