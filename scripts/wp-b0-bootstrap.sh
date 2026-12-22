#!/usr/bin/env bash
# B0: Docker WP + WooCommerce + theme + catalog & legal pages.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

if [[ ! -f .env ]]; then
  cp .env.wp.example .env
  echo "Created .env from .env.wp.example"
fi

# shellcheck disable=SC1091
set -a
source .env
set +a

WP_URL="${WP_URL:-http://localhost:${WP_PORT:-3013}}"
WP_TITLE="${WP_TITLE:-Маргарита Лисай}"
WP_ADMIN_USER="${WP_ADMIN_USER:-admin}"
WP_ADMIN_PASSWORD="${WP_ADMIN_PASSWORD:-admin}"
WP_ADMIN_EMAIL="${WP_ADMIN_EMAIL:-hello@marharytalisai.org}"

wpcli() {
  docker compose --profile cli run --rm wpcli "$@"
}

echo "→ Starting containers…"
docker compose up -d db wordpress

echo "→ Waiting for WordPress HTTP…"
for _ in $(seq 1 60); do
  if docker compose exec -T wordpress curl -sf -o /dev/null http://127.0.0.1/; then
    break
  fi
  sleep 2
done

if ! docker compose exec -T wordpress curl -sf -o /dev/null http://127.0.0.1/; then
  echo "WordPress did not become ready in time."
  exit 1
fi

if ! wpcli core is-installed 2>/dev/null; then
  echo "→ Installing WordPress…"
  wpcli core install \
    --url="$WP_URL" \
    --title="$WP_TITLE" \
    --admin_user="$WP_ADMIN_USER" \
    --admin_password="$WP_ADMIN_PASSWORD" \
    --admin_email="$WP_ADMIN_EMAIL" \
    --skip-email
else
  echo "→ WordPress already installed."
fi

wpcli option update blogname "$WP_TITLE"
wpcli option update blogdescription "Возвращение к источнику любви"
wpcli rewrite structure '/%postname%/' --hard

if wpcli core is-installed 2>/dev/null; then
  echo "→ WordPress core (wordpress.org)…"
  wpcli core update 2>/dev/null || true
  wpcli core update-db 2>/dev/null || true
fi

echo "→ WooCommerce…"
WOOCOMMERCE_VERSION="${WOOCOMMERCE_VERSION:-11.3.2}"
if wpcli plugin is-installed woocommerce 2>/dev/null; then
  wpcli plugin install woocommerce --version="$WOOCOMMERCE_VERSION" --force --activate
else
  wpcli plugin install woocommerce --version="$WOOCOMMERCE_VERSION" --activate
fi

echo "→ Remove default plugins (Akismet, Hello Dolly)…"
wpcli plugin delete akismet 2>/dev/null || true
wpcli plugin delete hello 2>/dev/null || true

echo "→ Lisay Belpost World…"
if ! wpcli plugin is-active lisay-belpost-world 2>/dev/null; then
  wpcli plugin activate lisay-belpost-world
else
  echo "   Already active."
fi

wpcli option update woocommerce_force_ssl_checkout no 2>/dev/null || true
wpcli option update woocommerce_queue_flush_rewrite_rules no 2>/dev/null || true

echo "→ Action Scheduler (clear past-due backlog)…"
wpcli action-scheduler run --hooks= --batch-size=50 2>/dev/null || true

echo "→ Theme lisay-margarita…"
wpcli theme activate lisay-margarita

wpcli option update woocommerce_currency BYN
wpcli option update woocommerce_currency_pos right_space
wpcli option update woocommerce_price_thousand_sep ''
wpcli option update woocommerce_price_decimal_sep ','
wpcli option update woocommerce_store_address "${WP_STORE_ADDRESS:-Гродненская область, г. Волковыск}"
wpcli option update woocommerce_store_city "Волковыск"
wpcli option update woocommerce_default_country "BY"
wpcli option update woocommerce_weight_unit "kg"
wpcli option update woocommerce_coming_soon "no"

if wpcli wc --help >/dev/null 2>&1; then
  wpcli wc tool run install_pages 2>/dev/null || true
fi

echo "→ Legal & info pages…"
wpcli eval-file /var/www/html/lisay-scripts/seed-pages.php

if [[ -x "$(command -v npx)" ]] && [[ -f package.json ]]; then
  echo "→ Export content from Next (catalog + pages + blog)…"
  npm run wp:export-content
fi

echo "→ Catalog from catalog-seed.json…"
wpcli eval-file /var/www/html/lisay-scripts/seed-products.php

echo "→ Shipping zones (Belpost)…"
wpcli eval-file /var/www/html/lisay-scripts/seed-shipping.php

echo "→ Demo blog posts & reading settings…"
wpcli eval-file /var/www/html/lisay-scripts/seed-posts.php

MENU_NAME="Primary"
if ! wpcli menu list --format=csv 2>/dev/null | grep -qi "^[0-9]*,${MENU_NAME},"; then
  wpcli menu create "$MENU_NAME" >/dev/null
  SHOP_ID="$(wpcli option get woocommerce_shop_page_id 2>/dev/null || echo 0)"
  if [[ "$SHOP_ID" != "0" && -n "$SHOP_ID" ]]; then
    wpcli menu item add-post "$MENU_NAME" "$SHOP_ID" --title="Оракул" 2>/dev/null || true
  fi
  BLOG_ID="$(wpcli post list --post_type=page --name=blog --field=ID --format=csv 2>/dev/null | head -1)"
  if [[ -n "$BLOG_ID" ]]; then
    wpcli menu item add-post "$MENU_NAME" "$BLOG_ID" --title="Блог" 2>/dev/null || true
  fi
  for pair in "delivery:Доставка и оплата" "contacts:Контакты"; do
    SLUG="${pair%%:*}"
    LABEL="${pair##*:}"
    PID="$(wpcli post list --post_type=page --name="$SLUG" --field=ID --format=csv 2>/dev/null | head -1)"
    if [[ -n "$PID" ]]; then
      wpcli menu item add-post "$MENU_NAME" "$PID" --title="$LABEL" 2>/dev/null || true
    fi
  done
  wpcli menu location assign "$MENU_NAME" primary 2>/dev/null || true
fi

echo ""
echo "B0 ready."
echo "  Site:   $WP_URL"
echo "  Admin:  $WP_URL/wp-admin/"
echo "  Login:  $WP_ADMIN_USER / $WP_ADMIN_PASSWORD"
echo "  Shop:   $WP_URL/shop/"
echo ""
echo "Products & pages: edit in WP admin. Re-run this script to refresh stubs (products skip existing slugs)."