#!/bin/bash
# Mengganti password satu akun di database Neon. Password diketik sendiri dan tidak ditampilkan.
set -euo pipefail
KLIEN=(${KLIEN_CMD:-docker run --rm -i --network host -e TUJUAN -e EMAIL -e SANDI postgres:15-alpine sh -c})
[ -n "${TUJUAN:-}" ] || { read -rsp "Tempel connection string Neon: " TUJUAN; echo; }
read -rp "Email akun: " EMAIL
read -rsp "Password baru (minimal 10 karakter): " SANDI; echo
[ ${#SANDI} -ge 10 ] || { echo "Terlalu pendek."; exit 1; }
export TUJUAN EMAIL SANDI
HASIL=$("${KLIEN[@]}" 'psql "$TUJUAN" -v ON_ERROR_STOP=1 -v email="$EMAIL" -v sandi="$SANDI" -qAt' <<'SQL'
update users set password = crypt(:'sandi', gen_salt('bf', 10)) where email = :'email' returning email;
SQL
)
[ -n "$HASIL" ] && echo "Password $HASIL sudah diganti." || { echo "Email tidak ditemukan."; exit 1; }
