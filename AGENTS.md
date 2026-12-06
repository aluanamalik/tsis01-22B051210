# Agent instructions

## Scope

Static three-language (kk, ru, en) personal website of Aluana Malik for KBTU TSIS #01, in `src/`, uploaded unchanged to InfinityFree `htdocs`. One page, eight sections: intro, education, subjects, activities, projects, plans, contact, privacy. No backend, no login, no forms, no third-party assets. Documentation lives in `docs/`, AI records in `ai/`, deliverables in `submission/`.

## Commands

- Preview: `python3 -m http.server 8000 --directory src`
- Checks: `NODE_PATH=<tools>/node_modules node scripts/check_site.js [url]` (writes `docs/evidence/auto-check-results.json`)
- Update tests.csv from results: `python3 scripts/update_tests.py`
- Rebuild submission files: `TOOLS=<tools> bash scripts/build_submission.sh`

## Conventions

- All visible text goes into `src/js/content.js` under `CONTENT.kk`, `CONTENT.ru`, `CONTENT.en` with identical keys. Never hard-code text in `app.js`.
- Static text nodes in HTML use `data-i18n="section.key"`; image alt text uses `data-i18n-alt`.
- Keep the markers: `data-testid="lang-kk|lang-ru|lang-en"`, `data-testid="menu"`, `data-section="..."`.
- Plain HTML/CSS/vanilla JS, no frameworks, no external fonts or CDNs, only `https://` links.
- Do not invent personal facts. Unknown facts stay as `FILL:` strings. Never add phone, address, grades, documents or photos of other people.
- Small commits with meaningful messages. Author: Aluana Malik.

## Acceptance criteria

- All AC-01..AC-11 in `docs/requirements.csv` hold; `scripts/check_site.js` passes all checks (A15 passes only when no `FILL:` remains).
- `<html lang>` changes with every language button; choice persists after reload.
- No horizontal scroll at 375 px; every image has alt text; no console errors, failed requests or `http://` assets.


- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
