# Requirements baseline

The full list with stable IDs is in [requirements.csv](requirements.csv): 10 FR, 7 NFR, 7 US and 11 Given/When/Then acceptance criteria over 2 iterations.

## Target audience

- University teachers and classmates at KBTU who check the TSIS #01 work.
- Recruiters and freelance clients looking for a junior UI/UX designer or a junior data analyst / data engineer.
- Visitors who read Kazakh, Russian or English, on desktop and on phones.

## User goals

- Understand quickly who Aluana is: KBTU student, UI/UX designer (Skillbox course, Figma), moving into data engineering.
- See education, completed subjects, activities, projects and plans.
- Open her portfolio (Behance, Dprofile) and GitHub.
- Contact her without her private data being exposed.

## Scope

In scope: a one-page static personal website (HTML, CSS, vanilla JavaScript) in three languages with eight content sections (intro, education, subjects, activities, projects, plans, contact, privacy), mobile menu, saved language choice, animations, automated checks, documentation and deployment to InfinityFree over HTTPS.

## Constraints

- Free hosting only: InfinityFree subdomain with HTTPS; no paid domain or platform subscription.
- Static files only (no database, no server code needed).
- Very short timeline: the build was done on the deadline day, 6 December 2026.
- Course rules: required `data-testid` and `data-section` markers, UTF-8, viewport, no `http://` assets, public repository without secrets.

## Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Not enough time before the deadline | Missing parts | Small iterations, required markers first, automated checks |
| AI-generated text makes false claims | Integrity problem | All personal facts marked `FILL:`/`VERIFY` in one file and confirmed by me |
| Poor Kazakh translation | Incomplete T5 | I review the Kazakh text myself before release |
| External profile sites block or change | Broken links | Automated link check plus manual check in a browser |
| Oversharing personal data | Privacy harm | No phone, address, grades, documents, photos of other people |

## Exclusions

- No login or authentication (`has_auth: false`), no private area.
- No contact form, no analytics, no cookies.
- No photos of me or other people, no certificates or documents.
- No additional languages beyond kk, ru, en in this release.

## Backlog and iterations

| Priority | Item | IDs | Iteration |
| --- | --- | --- | --- |
| 1 | Page skeleton with 8 `data-section` blocks and meta tags | FR-03..FR-09, NFR-05 | 1 |
| 2 | Three-language content file and switcher changing `<html lang>` | FR-01, US-01, AC-01, AC-02 | 1 |
| 3 | Visual design, own SVG artwork, animations | FR-03, NFR-06 | 1 |
| 4 | Mobile menu and 375 px layout | FR-10, US-03, AC-04, AC-05 | 2 |
| 5 | Remember language (localStorage) | FR-02, US-02, AC-03 | 2 |
| 6 | Accessibility: skip link, focus, alt text, reduced motion | NFR-03, US-07, AC-09, AC-10 | 2 |
| 7 | Automated checks and fixes | NFR-01..NFR-05 | 2 |
| 8 | Fill and verify personal content, deploy, test on hosted site | FR-04..FR-08 | 2 (pending) |

Iteration 1 (6 Dec 2026, evening): items 1–3. Iteration 2 (6 Dec 2026, evening): items 4–7; item 8 is finished by me after the build (see [08_checkpoints.md](08_checkpoints.md) for what changed and what is still pending).
