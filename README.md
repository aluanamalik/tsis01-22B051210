# TSIS #01 personal website

## Student

- Full name: Aluana Malik (Алуана Малик)
- Student ID: 22B051210
- Group: Tue, 16 - 19
- GitHub: [aluanamalik](https://github.com/aluanamalik)
- Course: Software Engineering, TSIS #01 "Vibe-Coded Personal Website", KBTU
- Vibe-coding tool: Grok Bot (AI assistant)

## Links

- Website (HTTPS): https://aluanamalik.infinityfreeapp.com/
- Repository: https://github.com/aluanamalik/tsis01-22B051210
- Release tag: `v1.0`

## Scope

A one-page static personal website in Kazakh, Russian and English: introduction, education (KBTU, major, high school), completed subjects, interests/achievements/extracurricular activities, projects, future plans, contact links (GitHub, Behance, Dprofile) and a privacy statement. Own design, own SVG artwork, animations, mobile menu, remembered language. No login, no forms, no cookies, no third-party assets. Details: [docs/01_requirements.md](docs/01_requirements.md).

## How to run

```bash
# view locally: open src/index.html in a browser, or
python3 -m http.server 8000 --directory src      # then open http://localhost:8000/

# automated checks (needs Node 18+, Google Chrome and puppeteer-core)
npm install --prefix /tmp/tsis-tools puppeteer-core marked
NODE_PATH=/tmp/tsis-tools/node_modules node scripts/check_site.js            # local src/
NODE_PATH=/tmp/tsis-tools/node_modules node scripts/check_site.js https://<site>/   # hosted site

# rebuild everything in submission/ (checks + tests.csv + PDFs + PPTX)
TOOLS=/tmp/tsis-tools bash scripts/build_submission.sh
```

Deploy: upload the contents of `src/` into InfinityFree `htdocs` (File Manager or FTP) and open the HTTPS address.

Edit content: all text is in `src/js/content.js` (search for `FILL:`).

## Repository map

```
README.md, AGENTS.md, LICENSES.md, submission.json
src/                 website (index.html, css/style.css, js/content.js, js/app.js, assets/*.svg)
docs/01..08_*.md     T1–T8 documentation
docs/requirements.csv, docs/tests.csv
docs/diagrams/       Mermaid sources (*.mmd) and rendered png/
docs/evidence/       initial prompt, first output, screenshots, automated results
ai/exchange-01..06   real AI exchanges
scripts/             check_site.js, update_tests.py, build_submission.sh, build_pdf.js, build_pptx.py
submission/          01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, 05_presentation.pptx
```


> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
