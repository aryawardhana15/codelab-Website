#!/bin/bash
# Memindahkan website ke Neon (database) dan Netlify (website). Dijalankan dari VPS lama.
# Website lama tetap jalan. Domain tidak disentuh.
# Dua tahap: bash pindah-hosting.sh situs   (Netlify, tanpa database)
#            bash pindah-hosting.sh data    (Neon, lalu pasang ulang)
set -euo pipefail
cd "$(dirname "$0")"
ENV_LAMA="${ENV_LAMA:-/root/codelab/.env}"
NAMA_SITUS="${NAMA_SITUS:-codelab-indonesia}"
SIMPAN=/root/.netlify-codelab; mkdir -p "$SIMPAN"; chmod 700 "$SIMPAN"

ambil() { grep -E "^$1=" "$ENV_LAMA" | tail -1 | cut -d= -f2- | sed -E "s/^[\"'](.*)[\"']$/\1/"; }
netlify() {
  docker run --rm -i -e NETLIFY_USE_LEGACY_AUTH_STORAGE=1 -e NODE_OPTIONS=--max-old-space-size=2048 \
    -v "$PWD/frontend":/kode -v "$SIMPAN":/root/.config/netlify -v codelab-npm:/root/.npm -w /kode node:22 \
    npx -y netlify-cli@latest "$@"
}

simpan_rahasia() { # menerima baris NAMA=nilai dari stdin
  local F=frontend/.env.pindah
  trap 'rm -f frontend/.env.pindah' EXIT
  (umask 077; cat > "$F")
  netlify env:import .env.pindah > /dev/null
  rm -f "$F"; echo "Rahasia tersimpan di Netlify."
}
pasang_paket() {
  docker run --rm -v "$PWD/frontend":/kode -v codelab-npm:/root/.npm -w /kode node:22 npm ci --no-audit --no-fund --silent
}
masuk_netlify() {
  if ! grep -qs '"token": *"' "$SIMPAN/config.json"; then
    echo "Buka alamat yang muncul di bawah, lalu klik Authorize."
    netlify login
  fi
}
ambil_database() {
  # Diisi pemilik di Netlify (Environment variables > DATABASE_URL). Boleh hasil salin "psql 'postgresql://...'".
  TUJUAN=$(netlify env:get DATABASE_URL --context production 2>/dev/null | grep -oE "postgres(ql)?://[^'\" ]+" | head -1 || true)
  if [ -z "$TUJUAN" ] && [ -t 0 ]; then
    read -rsp "Tempel connection string Neon di sini (tidak akan terlihat), lalu Enter: " TUJUAN; echo
  fi
  [ -n "$TUJUAN" ] || { echo "DATABASE_URL belum ada di Netlify."; exit 1; }
}

JWT=$(ambil JWT_SECRET); GROQ=$(ambil GROQ_API_KEY)
[ -n "$JWT" ] && [ -n "$GROQ" ] || { echo "JWT_SECRET atau GROQ_API_KEY tidak ada di $ENV_LAMA"; exit 1; }

case "${1:-}" in
situs)
  echo "=== NETLIFY ==="
  masuk_netlify
  if [ -f .netlify/state.json ]; then mkdir -p frontend/.netlify; mv .netlify/state.json frontend/.netlify/; fi
  [ -f frontend/.netlify/state.json ] || netlify sites:create --name "$NAMA_SITUS" --account-slug codelab-indonesia
  printf 'JWT_SECRET=%s\nGROQ_API_KEY=%s\n' "$JWT" "$GROQ" | simpan_rahasia
  pasang_paket
  netlify deploy --prod
  echo "=== SITUS TERPASANG, DATABASE BELUM ==="
  ;;
data)
  echo "=== DATABASE ==="
  masuk_netlify
  ambil_database
  export TUJUAN
  if [ "${LEWATI_DATA:-}" != "ya" ]; then bash database/pindah-ke-neon.sh; fi

  echo "=== MATERI ==="
  pasang_paket
  docker run --rm -e DATABASE_URL="$TUJUAN" -v "$PWD/frontend":/kode -w /kode node:22 node scripts/isi-materi.mjs

  echo "=== PASANG ==="
  printf 'DATABASE_URL=%s\n' "$TUJUAN" | simpan_rahasia
  netlify deploy --prod
  echo "=== SELESAI ==="
  ;;
tes)
  echo "=== TES ==="
  masuk_netlify
  ambil_database
  if [ "${BANGUN:-}" = "ya" ]; then
    pasang_paket
    docker run --rm -v "$PWD/frontend":/kode -w /kode -e NEXT_TELEMETRY_DISABLED=1 node:22 npm run build > /dev/null
  fi
  docker run --rm -e TES_TUTOR -e DATABASE_URL="$TUJUAN" -e JWT_SECRET="$JWT" -e GROQ_API_KEY="$GROQ" \
    -v "$PWD/frontend":/kode -w /kode node:22 node scripts/tes-asap.mjs
  ;;
cek-sandi) # Hanya membaca: akun admin dan mentor yang masih memakai password bawaan.
  masuk_netlify; ambil_database
  echo "select 'MASIH BAWAAN: ' || role || ' ' || email from users where role in ('admin','mentor') and not coalesce(is_suspended,false) and (password = crypt('admin123', password) or password = crypt('password123', password)) order by 1" \
    | docker run --rm -i -e TUJUAN="$TUJUAN" postgres:15-alpine sh -c 'psql "$TUJUAN" -v ON_ERROR_STOP=1 -qAt'
  echo "Cek selesai."
  ;;
pasang)
  masuk_netlify; pasang_paket
  netlify deploy --prod
  ;;
bersih) # Izin masuk Netlify tidak ditinggal di VPS.
  rm -rf "$SIMPAN"; echo "Izin Netlify di VPS sudah dihapus."
  ;;
*) echo "Pakai: bash pindah-hosting.sh situs | data | tes | pasang | bersih"; exit 1;;
esac
