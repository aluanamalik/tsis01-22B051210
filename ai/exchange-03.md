---
id: 3
date: 2026-12-06
tool: Grok Bot (AI assistant, agent mode with a Linux workspace)
model: not shown in the app
stage: testing
---
## Prompt summary
Write and run real automated checks against the course rules and record only real results.

## Exact prompt
> Run real automated checks you can actually run (e.g. a node/playwright or python script checking markers, lang switching, 375px no-scroll, alt text, http assets, links) and record REAL results only. Integrity: report only real things. Tests needing hosted site or another person: leave result fields to fill after deploy and mark honestly.

## Complete response
The assistant found that Playwright was not installed but Google Chrome 156 and Node 24 were, so it installed `puppeteer-core` and wrote `scripts/check_site.js` (local server for `src/`, 16 checks, screenshots). Complete output of run 1 (saved as `docs/evidence/auto-check-run1.json`):

```
PASS A01 meta charset utf-8, viewport, meaningful title — {"charset":"utf-8","viewport":true,"title":"Aluana Malik — UI/UX designer and KBTU student"}
PASS A02 all 8 data-section blocks present — 8/8 found
PASS A03 lang-kk/ru/en buttons change <html lang>, title and text — {"kk":{"lang":"kk","title":"Алуана Малик — UI/UX дизайнер, ҚБТУ студенті","h2":"Білім","firstEdu":"Қазақстан-Британ техникалық университеті (ҚБТУ)"},"ru":{"lang":"ru","title":"Алуана Малик — UI/UX дизайнер, студентка КБТУ","h2":"Образование","firstEdu":"Казахстанско-Британский технический университет (КБТУ)"},"en":{"lang":"en","title":"Aluana Malik — UI/UX designer and KBTU student","h2":"Education","firstEdu":"Kazakh-British Technical University (KBTU)"}}
PASS A04 language persists after reload (localStorage) — ru / ru
PASS A05 Kazakh letters (ә ғ қ ң ө ұ ү і) present in kk version — 
PASS A06 every <img> has non-empty alt — 1 images, missing alt: 0
PASS A07 all in-page links point to existing ids — ok
PASS A08 375 px wide: no horizontal scroll in kk/ru/en — {"kk":{"sw":375,"cw":375},"ru":{"sw":375,"cw":375},"en":{"sw":375,"cw":375}}
PASS A09 mobile: language buttons visible, menu opens and closes on link tap — {"langsVisible":true,"menuOpen":true,"menuClosed":true}
PASS A10 no failed requests, no console/JS errors — {"failed":[],"errors":[]}
PASS A11 no insecure http:// requests at runtime — none
PASS A12 no http:// URLs in src/ HTML/CSS/JS (SVG xmlns ignored) — none
PASS A13 no phone numbers or e-mail addresses in site source — {"phone":null,"email":null}
FAIL A14 external links use https and respond (status < 400) — [{"url":"https://www.behance.net/aluanamalik","https":true,"status":403},{"url":"https://dprofile.ru/alulu","https":true,"status":200},{"url":"https://github.com/Ikmatsamal/smart-campus-room-checker","https":true,"status":200},{"url":"https://github.com/aluanamalik","https":true,"status":200}]
FAIL A15 no unfilled FILL: placeholders left in content.js — 32 placeholder strings left
PASS A16 first Tab focuses the skip-to-content link — focused: skip

14/16 passed
```

## Output used
The script and its results; the screenshots in `docs/evidence/`; tests.csv rows T-01..T-16 link to these check IDs.

## Problems found
- A14 failed only for Behance (403) while the other links returned 200 → suspected bot blocking, investigated in exchange 04.
- A15 fails because 32 `FILL:` strings are still in content.js — a true failure, not a script bug.

## Changes made
- A14 changed (exchange 04).
- `scripts/update_tests.py` writes the real results into tests.csv so the document cannot drift from the evidence.

## Verification sources
`docs/evidence/auto-check-run1.json`, screenshots `desktop-kk/ru/en.png`, `mobile-375-*.png` checked visually by the assistant (Kazakh letters render, no overflow).
