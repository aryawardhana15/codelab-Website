#!/bin/bash
# Memindahkan website ke Neon (database) dan Netlify (website). Dijalankan dari VPS lama.
# Website lama tetap jalan. Domain tidak disentuh.
set -euo pipefail
cd "$(dirname "$0")"
ENV_LAMA="${ENV_LAMA:-/root/codelab/.env}"
NAMA_SITUS="${NAMA_SITUS:-codelab-indonesia}"
SIMPAN=/root/.netlify-codelab; mkdir -p "$SIMPAN"; chmod 700 "$SIMPAN"

ambil() { grep -E "^$1=" "$ENV_LAMA" | tail -1 | cut -d= -f2- | sed -E "s/^[\"'](.*)[\"']$/\1/"; }
netlify() {
  docker run --rm -i -e NETLIFY_USE_LEGACY_AUTH_STORAGE=1 -e NODE_OPTIONS=--max-old-space-size=2048 \
    -v "$PWD":/kode -v "$SIMPAN":/root/.config/netlify -v codelab-npm:/root/.npm -w /kode node:22 \
    npx -y netlify-cli@latest "$@"
}

JWT=$(ambil JWT_SECRET); GROQ=$(ambil GROQ_API_KEY)
[ -n "$JWT" ] && [ -n "$GROQ" ] || { echo "JWT_SECRET atau GROQ_API_KEY tidak ada di $ENV_LAMA"; exit 1; }

echo "=== DATABASE ==="
read -rsp "Tempel connection string Neon di sini (tidak akan terlihat), lalu Enter: " TUJUAN; echo
export TUJUAN
if [ "${LEWATI_DATA:-}" != "ya" ]; then bash database/pindah-ke-neon.sh; fi

echo "=== MATERI ==="
docker run --rm -v "$PWD/frontend":/kode -v codelab-npm:/root/.npm -w /kode node:22 npm ci --no-audit --no-fund --silent
docker run --rm -e DATABASE_URL="$TUJUAN" -v "$PWD/frontend":/kode -w /kode node:22 node scripts/isi-materi.mjs

echo "=== NETLIFY ==="
if ! grep -qs '"token": *"' "$SIMPAN/config.json"; then
  echo "Buka alamat yang muncul di bawah, lalu klik Authorize."
  netlify login
fi
[ -f .netlify/state.json ] || netlify sites:create --name "$NAMA_SITUS" --account-slug codelab-indonesia

RAHASIA=.env.pindah; trap 'rm -f "$RAHASIA"' EXIT; (umask 077; printf 'DATABASE_URL=%s\nJWT_SECRET=%s\nGROQ_API_KEY=%s\n' "$TUJUAN" "$JWT" "$GROQ" > "$RAHASIA")
netlify env:import "$RAHASIA" > /dev/null
rm -f "$RAHASIA"
echo "Rahasia sudah tersimpan di Netlify."

netlify deploy --prod
# Izin masuk Netlify tidak ditinggal di VPS.
rm -rf "$SIMPAN"
echo "=== SELESAI ==="
