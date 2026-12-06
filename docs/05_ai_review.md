# AI workflow and agentic review

## Context given to the agent

The AI tool was **Grok Bot**, an AI assistant working as an agent with a Linux workspace (model name not shown in the app). I gave it my request, the course template (`tsis01-StudentID.zip`), the Submission Guide and the TSIS #01 slides. The assistant turned this into a structured brief (saved in `docs/evidence/initial_prompt.md`) with: the required repository structure, the `data-testid` / `data-section` rules, privacy limits (no phone, address, grades, documents), my public facts (KBTU, Skillbox UI/UX course, Figma, Behance, Dprofile, GitHub, interest in data engineering), the hosting target (InfinityFree static `htdocs`) and the instruction to report only real tests and exchanges. For the review step the agent was pointed at `src/index.html`, `src/css/style.css`, `src/js/app.js`, `src/js/content.js` and `docs/requirements.csv` and asked to review against requirements, security, accessibility and maintainability (exchange 06).

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Content with class `.reveal` starts at opacity 0, so if JavaScript fails the whole page looks empty; add a no-JS fallback | accepted | Verified by reading the CSS: nothing set `.no-js`. A real dependability defect | commit 1c60236, `src/index.html`, `src/js/app.js`, check A18 / T-17 PASS |
| R-02 | Language buttons only say "KK/RU/EN"; give them accessible names in their own language and a `lang` attribute | accepted | Screen readers spell the codes; NFR-03 | commit 1c60236, `src/index.html` |
| R-03 | NFR-06 (page weight) has no test; add an automated size check | accepted | Every NFR should be verifiable | commit 5bacdab, `scripts/check_site.js` A17 / T-16 PASS (47.8 KB) |
| R-04 | Add security headers through an `.htaccess` file (CSP, Referrer-Policy) | corrected | InfinityFree free hosting does not guarantee custom headers from `.htaccess`, so I used `<meta http-equiv="Content-Security-Policy">` and `<meta name="referrer">` in the HTML instead, which work on any static host; checked that no CSP errors appear (inline `style.setProperty` is allowed) | commit 1c60236, `src/index.html`, check A10 PASS |
| R-05 | Load a Google Font for nicer typography | rejected | Adds an external request and third-party tracking, a licence entry and a failure point; system serif/sans stack gives the same look without it (decision 3 in 03_design.md) | `src/css/style.css` (font stacks), check A17 |
| R-06 | Add a contact form that sends e-mail | rejected | Would collect visitor data, need input validation and spam protection, and InfinityFree limits mail; the privacy requirement (NFR-04, US-06) is better met with profile links | `docs/02_content_privacy.md`, check A13 |
| R-07 | Set the initial `<html lang>` to `kk` because Kazakh is the default language | rejected | The static fallback text in `index.html` (seen without JavaScript) is English, so `lang="en"` is correct for it; JavaScript sets the right language immediately on load | `src/index.html`, check A03 |

| R-08 | Replace the completed-subjects block with a hobbies section | rejected | The assignment and the automated checker require a `data-section="subjects"` block with completed subjects. Hobbies belong in Interests; subjects stay, waiting for my confirmed list | my message of 2026-12-06 item 4, `src/js/content.js`, check A02, `ai/exchange-07.md` |

Totals: 3 accepted, 1 corrected, 4 rejected. Every accepted or corrected item was verified by rerunning `scripts/check_site.js` (run 2: 17/18 passed; the only failure is unfilled personal placeholders, A15).
