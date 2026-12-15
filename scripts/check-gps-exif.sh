#!/usr/bin/env bash
# Falla si alguna imagen rastreada por git contiene metadatos GPS.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if ! command -v exiftool >/dev/null 2>&1; then
  echo "exiftool no está instalado; instálalo o usa la acción de CI." >&2
  exit 1
fi

shopt -s nullglob
found=0

while IFS= read -r -d '' file; do
  if exiftool -GPSLatitude -GPSLongitude -n "$file" 2>/dev/null | grep -qE '.+'; then
    echo "ERROR: Se encontró GPS EXIF en: $file" >&2
    exiftool -GPSLatitude -GPSLongitude "$file" 2>/dev/null || true
    found=1
  fi
done < <(find . -type f \( \
  -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' \
  \) ! -path './.git/*' -print0)

if [[ "$found" -ne 0 ]]; then
  echo "" >&2
  echo "Elimina GPS y otros metadatos sensibles antes de subir fotos, por ejemplo:" >&2
  echo "  exiftool -all= imagen.jpg" >&2
  exit 1
fi

echo "OK: ninguna imagen con GPS EXIF detectada."