#!/usr/bin/env bash
# Rebuilds assets/pdf/Alen_Tisljar_CV.pdf (a real text PDF) from assets/js/cv-data.js.
# Run it after every change to cv-data.js. Needs node and WeasyPrint
# (WEASYPRINT=/path/to/weasyprint to use one from a virtualenv).
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp --suffix=.html)
trap 'rm -f "$tmp"' EXIT
node tools/build-cv-pdf.mjs > "$tmp"
"${WEASYPRINT:-weasyprint}" "$tmp" assets/pdf/Alen_Tisljar_CV.pdf
echo "Wrote assets/pdf/Alen_Tisljar_CV.pdf"
