---
id: 6
date: 2026-12-06
tool: Grok Bot (AI assistant, agent mode with a Linux workspace)
model: not shown in the app
stage: review
---
## Prompt summary
Agentic review of the code against requirements, security, accessibility and maintainability, with decisions recorded.

## Exact prompt
> docs/05_ai_review.md table (≥3 accepted, 1 corrected, 1 rejected)

Context given: `src/index.html`, `src/css/style.css`, `src/js/app.js`, `src/js/content.js`, `docs/requirements.csv`; task from the slides: "Ask an agent to review the code against requirements, security, accessibility and maintainability. Verify every important finding yourself."

## Complete response
Findings of the review pass (verbatim summary of each):
- R-01: `.reveal` elements start at `opacity:0`; the `.no-js .reveal` rule exists but nothing sets `no-js`, so without JavaScript the page is empty. Add `class="no-js"` to `<html>` and remove it in app.js.
- R-02: Language buttons expose only "KK/RU/EN"; add `aria-label` in each language's own name and `lang` attributes.
- R-03: NFR-06 (page weight < 200 KB) has no automated check; add one.
- R-04: Add security headers (CSP, Referrer-Policy) in `.htaccess`.
- R-05: Use a Google Font for typography.
- R-06: Add a contact form that e-mails the owner.
- R-07: Set the initial `<html lang>` to `kk` because Kazakh is the default.

Decisions and verification are in `docs/05_ai_review.md`. After applying R-01..R-04 the checks were rerun (run 2, complete output):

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
PASS A14 external links use https and respond (status < 400); bot-blocked hosts listed for manual check — {"checked":[{"url":"https://dprofile.ru/alulu","https":true,"status":200,"via":"node fetch"},{"url":"https://github.com/Ikmatsamal/smart-campus-room-checker","https":true,"status":200,"via":"node fetch"},{"url":"https://github.com/aluanamalik","https":true,"status":200,"via":"node fetch"}],"manualCheckNeeded":[{"url":"https://www.behance.net/aluanamalik","https":true,"status":400,"via":"chrome"}]}
FAIL A15 no unfilled FILL: placeholders left in content.js — 32 placeholder strings left
PASS A17 total size of src/ under 200 KB, no external requests — 47.8 KB in 6 files
PASS A18 hero text visible with JavaScript disabled — h1 opacity: 1
PASS A16 first Tab focuses the skip-to-content link — focused: skip

17/18 passed
```

## Output used
R-01, R-02, R-03 accepted; R-04 corrected (meta CSP + referrer instead of `.htaccess`); R-05, R-06, R-07 rejected with reasons.

## Problems found
The review was done by the same AI tool that wrote the code, so it can share the same blind spots; that is why every finding was checked against the code and a test, and manual testing by another person is still required (T-21).

## Changes made
Commit 1c60236 (`src/index.html`, `src/js/app.js`, `src/css/style.css`), commit 5bacdab (checks A17, A18).

## Verification sources
`docs/evidence/auto-check-run2.json` (17/18; only A15 placeholders fail), tests T-16 and T-17, CSP: no console errors in A10.
