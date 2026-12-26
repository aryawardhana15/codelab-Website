#!/bin/bash
# Menyalin seluruh data website dari database di VPS ke Neon.
# Data di VPS hanya dibaca, tidak diubah. Jalankan di VPS: bash database/pindah-ke-neon.sh
set -euo pipefail
cd "$(dirname "$0")/.."

SUMBER=(${SUMBER_CMD:-docker exec codelab-db sh -c})
KLIEN=(${KLIEN_CMD:-docker run --rm -i --network host -e TUJUAN postgres:15-alpine sh -c})

if [ -z "${TUJUAN:-}" ]; then
  read -rsp "Tempel connection string Neon (tidak akan terlihat), lalu Enter: " TUJUAN; echo
fi
export TUJUAN
case "$TUJUAN" in postgres://*|postgresql://*) ;; *) echo "Bukan connection string Postgres."; exit 1;; esac
# Pemindahan butuh sambungan langsung, bukan pooler.
TUJUAN="${TUJUAN/-pooler./.}"

ke_neon()  { "${KLIEN[@]}" 'psql "$TUJUAN" -v ON_ERROR_STOP=1 -qAt'; }
dari_vps() { "${SUMBER[@]}" "$1"; }

ADA=$(echo "select count(*) from information_schema.tables where table_schema='public'" | ke_neon)
if [ "$ADA" != "0" ]; then echo "Database tujuan sudah berisi $ADA tabel. Berhenti supaya tidak menimpa."; exit 1; fi

echo "1/4 Menyalin data..."
BERKAS=$(mktemp); trap 'rm -f "$BERKAS"' EXIT
dari_vps 'pg_dump -U "${POSTGRES_USER}" -d "${POSTGRES_DB}" --no-owner --no-acl' > "$BERKAS"
(echo "begin;"; grep -v '^CREATE SCHEMA public\|^COMMENT ON SCHEMA public' "$BERKAS"; echo "commit;") | ke_neon > /dev/null
ke_neon < database/event_images.sql

echo "2/4 Memindahkan gambar event..."
echo "select id || ' ' || thumbnail_image_url from events where thumbnail_image_url like 'http%'" | ke_neon | while read -r ID URL; do
  GAMBAR=$(mktemp)
  if ! JENIS=$(curl -fsSL -m 60 -o "$GAMBAR" -w '%{content_type}' "$URL"); then echo "   Event $ID: gambar tidak bisa diambil, alamat lama dibiarkan."; rm -f "$GAMBAR"; continue; fi
  JENIS="${JENIS%%;*}"
  case "$JENIS" in image/*) ;; *) echo "   Event $ID: bukan gambar, dilewati."; rm -f "$GAMBAR"; continue;; esac
  UUID=$(cat /proc/sys/kernel/random/uuid)
  { echo "begin; insert into event_images (id, mime_type, data) values ('$UUID', '$JENIS', decode('"; base64 -w0 "$GAMBAR"; echo "', 'base64'));"
    echo "update events set thumbnail_image_url = '/api/events/images/$UUID' where id = $ID; commit;"; } | ke_neon
  rm -f "$GAMBAR"; echo "   Event $ID: selesai."
done

echo "3/4 Mencocokkan jumlah baris..."
HITUNG="select table_name || ' ' || (xpath('/row/c/text()', query_to_xml('select count(*) as c from public.' || quote_ident(table_name), false, true, '')))[1]::text from information_schema.tables where table_schema='public' and table_type='BASE TABLE' and table_name <> 'event_images' order by 1"
A=$(dari_vps "psql -U \"\$POSTGRES_USER\" -d \"\$POSTGRES_DB\" -qAt -c \"$HITUNG\""); B=$(echo "$HITUNG" | ke_neon)
if [ "$A" = "$B" ]; then echo "   Sama persis di $(echo "$A" | wc -l) tabel."; else echo "   ADA YANG BEDA:"; diff <(echo "$A") <(echo "$B") || true; exit 1; fi

echo "   Menghapus akun uji beban dari database baru..."
if SISA=$(ke_neon < database/hapus-akun-uji.sql); then echo "   Selesai, tersisa $SISA akun."; else echo "   Tidak jadi dihapus, semua akun tetap ada."; fi

echo "4/4 Memeriksa akun admin dan mentor yang masih memakai password bawaan..."
echo "create extension if not exists pgcrypto;" | ke_neon 2>/dev/null
LEMAH="role in ('admin','mentor') and (password = crypt('admin123', password) or password = crypt('password123', password))"
DAFTAR=$(echo "select role || ' ' || email from users where $LEMAH order by 1" | ke_neon)
if [ -n "$DAFTAR" ]; then
  echo "$DAFTAR" | sed 's/^/   /'
  if [ -t 0 ]; then read -rp "Ketik ya untuk mengunci semua akun di atas di database baru: " JAWAB
  else
    # Tanpa terminal: hanya akun demo yang dikunci. Akun orang asli diganti sendiri lewat halaman profil.
    JAWAB=ya; LEMAH="$LEMAH and (email = 'admin@codelab.com' or email like '%@mentor.com')"
    echo "   Yang dikunci hanya admin@codelab.com dan akun @mentor.com."
  fi
  if [ "$JAWAB" = "ya" ]; then
    echo "update users set password = crypt(encode(gen_random_bytes(24), 'hex'), gen_salt('bf', 10)) where $LEMAH" | ke_neon
    echo "   Terkunci. Akun lain ganti password lewat halaman profil."
  fi
else echo "   Tidak ada."; fi
echo "Selesai. Website di VPS tidak berubah."
