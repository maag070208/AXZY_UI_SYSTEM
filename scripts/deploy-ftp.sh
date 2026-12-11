#!/usr/bin/env bash
# Compila el sitio (portafolio + sandbox, dist-app/) y lo sube por FTP a Hostinger.
# Uso:
#   1. cp scripts/deploy.env.example scripts/deploy.env   (si no existe)
#   2. pon la contraseña en FTP_PASS de scripts/deploy.env
#   3. pnpm deploy:ftp            (o ./scripts/deploy-ftp.sh --no-build para subir lo ya compilado)
# Sube sin borrar nada del servidor: los archivos remotos que no estén en dist-app/ se quedan.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="$ROOT/scripts/deploy.env"
if [ -f "$ENV_FILE" ]; then
  # shellcheck disable=SC1090
  source "$ENV_FILE"
fi

: "${FTP_HOST:?Falta FTP_HOST en scripts/deploy.env}"
: "${FTP_USER:?Falta FTP_USER en scripts/deploy.env}"
: "${FTP_PASS:?Falta FTP_PASS en scripts/deploy.env}"
FTP_PORT="${FTP_PORT:-21}"
FTP_DIR="${FTP_DIR:-/domains/axzy.dev/public_html}"
FTP_SSL="${FTP_SSL:-yes}"
HOST="${FTP_HOST#ftp://}"
HOST="${HOST#ftps://}"

command -v lftp >/dev/null 2>&1 || { echo "Falta lftp: brew install lftp" >&2; exit 1; }

cd "$ROOT"
if [ "${1:-}" != "--no-build" ]; then
  echo "→ Compilando el sitio (pnpm build:app)…"
  pnpm build:app
fi
[ -f dist-app/index.html ] || { echo "No existe dist-app/index.html" >&2; exit 1; }

echo "→ Subiendo dist-app/ a ftp://$HOST:$FTP_PORT/$FTP_DIR …"
# La contraseña viaja por variable de entorno (--env-password), no en la línea de comandos.
LFTP_PASSWORD="$FTP_PASS" lftp --env-password -u "$FTP_USER" -p "$FTP_PORT" "ftp://$HOST" <<LFTP
set ftp:ssl-allow $FTP_SSL
set ssl:verify-certificate no
set net:timeout 25
set net:max-retries 3
set mirror:parallel-transfer-count 4
mirror -R --verbose dist-app/ "$FTP_DIR/"
bye
LFTP

echo "✓ Deploy listo: https://axzy.dev/"
