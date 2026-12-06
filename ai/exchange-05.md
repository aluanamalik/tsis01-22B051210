---
id: 5
date: 2026-12-06
tool: Grok Bot (AI assistant, agent mode with a Linux workspace)
model: not shown in the app
stage: refactoring
---
## Prompt summary
Keep content separate from presentation and make the evidence files rebuildable after I fill in my details.

## Exact prompt
> Personal details (high school, interests, achievements, completed subjects, activities, future plans) are coming from Luna — put clearly marked placeholders in ONE data file (e.g. src/js/content.js with all three languages) so I can fill them in fast ... Make a build script (e.g. scripts/build_submission.sh) so I can rebuild PDFs after filling placeholders and URLs.

## Complete response
- All visible text was moved into `src/js/content.js`; `index.html` keeps only `data-i18n` keys and English fallback text, `app.js` renders lists (education, subjects, projects, plans, contact, marquee) from arrays, so adding a subject means adding one object per language, no HTML change.
- A string starting with `FILL:` gets the CSS class `fill` (yellow highlight) so unfinished content is visible on the page, and check A15 counts them.
- Test results are no longer typed by hand: `scripts/update_tests.py` reads `docs/evidence/auto-check-results.json` and fills `actual`, `result`, `date` of the rows linked through `auto-check-results.json#Axx` in the `evidence` column; manual/deployed rows are untouched.
- `scripts/build_submission.sh` runs: checks → update tests.csv → diagrams → `01_Report.pdf` and `03_AI_Evidence.pdf` from the Markdown/CSV (Chrome print-to-PDF) → `05_presentation.pptx`.

Commit history at this point:
```
ce7c214 Start from course template tsis01-StudentID
6ef9512 Save exact initial prompt as T4 evidence
15cf137 Add semantic page skeleton with data-section blocks and own SVG artwork
3802551 Add responsive design system, animations and mobile menu styles
268e5fa Add trilingual content file and language switching with localStorage
813a4c5 Add automated browser checks and first render evidence (run 1: 14/16)
6cea593 Retry bot-blocked links in Chrome and list Behance for manual link check
bacbfef Write T1 requirements baseline, backlog and requirements.csv; T2 content and privacy review
5bbeb7e Add T3 design doc with sitemap, wireframes, use-case, sequence and component diagrams
de93319 Render Mermaid diagrams to PNG for the report
1c60236 Review fixes: keep content visible without JS, add CSP and referrer meta, label language buttons
5bacdab Add page-weight and no-JS checks; run 2 evidence (17/18, only placeholders left)
1d3461e Add tests.csv traceability (22 tests) and updater from automated results
fcc325e Document testing results and agentic review decisions
b873400 Add deployment template and honest checkpoint log
05ccd51 Write reflection (569 words)
c62adde Fill README, AGENTS, LICENSES, submission.json and submission text files
```

## Output used
The content/behaviour split, the updater and the build script.

## Problems found
The `when` years of my KBTU study ("2022 — now") come from my student ID prefix 22B and need my confirmation (marked `VERIFY`).

## Changes made
Placeholder list documented in README (search `FILL:`).

## Verification sources
Check A15 count, rerun of `scripts/update_tests.py` (22 rows, every AC covered), `git log`.
