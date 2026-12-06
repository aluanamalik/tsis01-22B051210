#!/usr/bin/env bash
# Rebuild everything in submission/ after editing content or docs.
# Needs: Node 18+, Google Chrome, python3 with python-pptx, and npm packages puppeteer-core, marked
#        (optional @mermaid-js/mermaid-cli) installed in $TOOLS.
# Usage: TOOLS=/path/to/tools bash scripts/build_submission.sh [hosted-url]
set -euo pipefail
cd "$(dirname "$0")/.."
TOOLS="${TOOLS:-/workspace/tsis01-tools}"
export NODE_PATH="$TOOLS/node_modules" CHROME="${CHROME:-/usr/bin/google-chrome}"
if [ ! -d "$TOOLS/node_modules/puppeteer-core" ] || [ ! -d "$TOOLS/node_modules/marked" ]; then
  mkdir -p "$TOOLS" && npm install --prefix "$TOOLS" puppeteer-core marked
fi
echo "== 1. automated checks"; node scripts/check_site.js ${1:-} || true
echo "== 2. tests.csv";        python3 scripts/update_tests.py
echo "== 3. diagrams"
if [ -x "$TOOLS/node_modules/.bin/mmdc" ]; then
  printf '{"executablePath":"%s","args":["--no-sandbox"]}' "$CHROME" > "$TOOLS/pptr.json"
  mkdir -p docs/diagrams/png
  for f in docs/diagrams/*.mmd; do "$TOOLS/node_modules/.bin/mmdc" -q -p "$TOOLS/pptr.json" -i "$f" -o "docs/diagrams/png/$(basename "$f" .mmd).png" -b white -s 2; done
else echo "mermaid-cli not found, keeping existing PNGs"; fi
echo "== 4. PDFs";  node scripts/build_pdf.js
echo "== 5. PPTX";  python3 scripts/build_pptx.py
rm -rf build-tmp
echo "== remaining FILL: placeholders"; grep -rn "FILL:" src/js/content.js README.md submission.json docs/06_deployment.md submission/*.txt || echo "none"
