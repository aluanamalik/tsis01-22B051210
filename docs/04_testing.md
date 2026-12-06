# Testing, security and quality

The traceability table is [tests.csv](tests.csv): 22 tests, every acceptance criterion AC-01..AC-11 appears at least once. Automated rows are filled from the real script output; rows marked `PENDING` have not been run yet and have no result.

## Automated checks

Script: `scripts/check_site.js` (Node 24, `puppeteer-core`, Google Chrome 156 headless). It serves `src/` on a local server (or takes a URL: `node scripts/check_site.js https://<site>/`) and runs 18 checks (A01–A18): meta tags, 8 `data-section` blocks, `lang-kk/ru/en` switching of `<html lang>`, title and text, localStorage persistence, Kazakh letters, alt text, in-page anchors, 375 px horizontal scroll in all languages, mobile menu, failed requests and console errors, insecure `http://` requests and URLs, phone/e-mail scan, external link status, unfilled placeholders, page weight, no-JS visibility and keyboard skip link. Results: `docs/evidence/auto-check-results.json`; screenshots `desktop-kk/ru/en.png`, `mobile-375-kk/ru/en.png`, `mobile-375-menu.png`, `full-page-en.png`.

| Run | Date (UTC+5) | Result | Saved as |
| --- | --- | --- | --- |
| 1 | 2026-12-06 | 14/16 passed. FAIL A14 (Behance 403), FAIL A15 (32 placeholders) | `docs/evidence/auto-check-run1.json` |
| 2 | 2026-12-06 | 17/18 passed (after A14 fix, review fixes and new checks A17, A18). FAIL A15 (32 placeholders) | `docs/evidence/auto-check-run2.json` |
| latest | see file | rerun by `scripts/build_submission.sh` | `docs/evidence/auto-check-results.json` |

## Manual user testing

T-18 (hosted desktop, three languages) was carried out on 2026-12-06: the public HTTPS page was hard-reloaded and language switching was seen; a headless Chrome run against the live URL later the same day passed the automated checks (see 06_deployment.md). The owner confirmed that the hosted site opens on her phone. T-20 stays PENDING because use of the menu on a physical phone was not separately recorded, even though a 375 px check of the live URL passed. T-21 (another person) and T-22 (Firefox or Safari) have not been done.

## Defects and corrections

| Defect | Found by | Correction | Evidence |
| --- | --- | --- | --- |
| Behance link reported as broken (403 to Node fetch, 400 to headless Chrome) although the URL is the real profile; the site blocks automated clients | Automated run 1 (A14) | Retry 403/429 in Chrome; Behance listed separately for a manual browser check (T-19) | commit 6cea593, run1 vs run2 JSON |
| Page content invisible if JavaScript fails (`.reveal` started at opacity 0) | AI code review R-01 | `no-js` class on `<html>`, removed by app.js; CSS keeps `.no-js .reveal` visible; new check A18 | commit 1c60236, T-17 |
| Language buttons read as "K K" by screen readers | AI code review R-02 | `aria-label` with the language's own name and `lang` attribute | commit 1c60236 |
| Personal facts missing (major, school, hobbies, extra achievements) | Check A15 | Marked `FILL:` and highlighted; owner fills them before v1.0 | T-07 (FAIL until filled) |

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** all links are `https://`; no `http://` assets (A11, A12). The site must be opened through the HTTPS version of the InfinityFree subdomain (T-18 pending).
- **Content Security Policy:** meta CSP allows only same-origin scripts, styles and images, no forms, no connections; no CSP violations were logged (A10).
- **Input validation:** the site has no forms and no user input except the language buttons; the language value from localStorage is checked against the list `kk, ru, en` before use.
- **Secrets:** none are needed. The repository contains no passwords, tokens or hosting credentials; `.gitignore` excludes local tool folders.
- **Authentication:** none (`has_auth: false`), so no login to attack and no private area.
- **Failure handling:** localStorage access is wrapped in try/catch (private mode); unknown language falls back to Kazakh; a `noscript` message explains that language switching needs JavaScript; content stays visible without JavaScript (A18).
- **Backup:** the source is in the public Git repository (GitHub) with tag v1.0; the InfinityFree `htdocs` copy can always be rebuilt from `src/`.
