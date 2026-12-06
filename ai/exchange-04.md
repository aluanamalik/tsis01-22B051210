---
id: 4
date: 2026-12-06
tool: Grok Bot (AI assistant, agent mode with a Linux workspace)
model: not shown in the app
stage: debugging
---
## Prompt summary
Find out why the Behance link fails the automated link check (A14) and fix the check without hiding a real problem.

## Exact prompt
Follow-up step taken by the assistant after run 1 (its own instruction while working, based on the integrity rule of the brief):
> FAIL A14 external links use https and respond (status < 400) — behance.net/aluanamalik returned 403. Check whether the link is wrong or the site blocks bots; fix the check honestly.

## Complete response
1. Checked the same URL with curl from the workspace: `curl behance: 400`.
2. Changed the check to retry 403/429 responses by opening the URL in the real headless Chrome. Result of that run:
```
FAIL A14 external links use https and respond (status < 400) — [{"url":"https://www.behance.net/aluanamalik","https":true,"status":400,"via":"chrome"},{"url":"https://dprofile.ru/alulu","https":true,"status":200,"via":"node fetch"},{"url":"https://github.com/Ikmatsamal/smart-campus-room-checker","https":true,"status":200,"via":"node fetch"},{"url":"https://github.com/aluanamalik","https":true,"status":200,"via":"node fetch"}]
14/16 passed
```
3. Conclusion: Behance answers 403 to Node fetch and 400 to curl and headless Chrome from a server IP — it blocks automated clients; the URL is the real profile address. The check now lists bot-blocked hosts separately (`manualCheckNeeded`) and still fails for any other broken or non-HTTPS link. A manual test T-19 (open Behance in a normal browser) was added to tests.csv with result left empty until it is done.

## Output used
Modified A14 in `scripts/check_site.js` (commits 6cea593 and the follow-up), new row T-19 in tests.csv.

## Problems found
The automated tool cannot prove the Behance link works; only a person in a normal browser can.

## Changes made
Split automated vs manual link verification; documented in 04_testing.md "Defects and corrections".

## Verification sources
curl output, Chrome response status, `docs/evidence/auto-check-run2.json` (A14 PASS with Behance under `manualCheckNeeded`).
