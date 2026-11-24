#!/usr/bin/env bash
# Downloads the current captainjays.net brand/menu assets into public/brand/.
# Run from the repo root on a machine that can reach captainjays.net.
set -euo pipefail
OUT=public/brand
mkdir -p "$OUT/logo" "$OUT/photos" "$OUT/menus"
WP=https://www.captainjays.net/wp-content/uploads
get() { curl -fsSL -A "Mozilla/5.0" -o "$2" "$1" && echo "ok  $2" || echo "FAIL $1"; }
get "$WP/2021/01/MAINLOGO.png"                                          "$OUT/logo/main-logo.png"
get "$WP/2021/01/new_logo-page-001-removebg-preview-200x141.png"        "$OUT/logo/logo-200x141.png"
get "https://captainjaysops.prime-techai.com/login-logo.png"            "$OUT/logo/ops-login-logo.png"
get "https://captainjaysops.prime-techai.com/logo.png"                  "$OUT/logo/ops-logo.png"
get "https://captainjaysretail.net/cdn/shop/files/Design_sans_titre_74_150x.png?v=1739074200" "$OUT/logo/retail-logo.png"
get "$WP/2020/12/8147411P1.jpg"                                         "$OUT/photos/family.jpg"
get "$WP/2021/01/History_edited.jpg"                                    "$OUT/photos/history.jpg"
get "https://captainjaysops.prime-techai.com/careers-hero.png"          "$OUT/photos/careers-hero.png"
get "https://captainjaysops.prime-techai.com/careers-team.png"          "$OUT/photos/careers-team.png"
get "https://captainjaysretail.net/cdn/shop/files/The_Best_LEMON_PEPPER_in_Town_6.png?v=1739072960" "$OUT/photos/lemon-pepper-hero.png"
get "https://captainjaysretail.net/cdn/shop/files/lemon_pepper.png?v=1773373093" "$OUT/photos/lemon-pepper-product.png"
get "$WP/2026/03/CaptainJays-_FriedTV-NEWMenu-CHICKEN-1-scaled.jpg"     "$OUT/menus/fried-chicken.jpg"
get "$WP/2026/03/CaptainJays-_FriedTV-NEWMenu-FISH-L.jpg"               "$OUT/menus/fried-fish.jpg"
get "$WP/2026/03/CaptainJays-_FRESH-TV-Menu-CHICKEN-1-1-1-scaled.jpg"   "$OUT/menus/fresh-chicken.jpg"
get "$WP/2026/03/CaptainJays-_FRESH-TV-Menu-FISH-L.jpg"                 "$OUT/menus/fresh-fish.jpg"
