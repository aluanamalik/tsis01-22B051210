# Content, privacy and ethics

## Content inventory (kk, ru, en)

All text is stored once per language in `src/js/content.js`; the three versions have the same structure and keys.

| Item | kk | ru | en | Source / owner |
| --- | --- | --- | --- | --- |
| Page title and description | yes | yes | yes | Me (Aluana Malik) |
| Navigation, buttons, skip link, menu label | yes | yes | yes | Me |
| Introduction (name, role, city: Almaty) | yes | yes | yes | Me |
| Education: KBTU (SITE, Information Systems, 2022—now), Nazarbayev Intellectual School of Physics and Mathematics (Almaty; years not published), Skillbox course, Sulumodels modelling school (2023–2024) | yes | yes | yes | Me |
| Completed subjects (4 items, no grades) | yes | yes | yes | Me |
| Interests, achievements, extracurricular | yes | yes | yes | Me |
| Projects: Behance, Dprofile, Smart Campus Room Checker, this site | yes | yes | yes | Me; team repo owned by Ikmat Samal |
| Future plans | yes | yes | yes | Me |
| Contact links (GitHub, Behance, Dprofile, Telegram @em_ulula) and privacy statement | yes | yes | yes | Me |
| Hero illustration `src/assets/hero.svg` | alt in 3 languages | | | Drawn as SVG code for this project, owner: me |
| Header logo and favicon `src/assets/logo-lunify.png`, `favicon-32.png` | alt in 3 languages | | | My Lunify Behance project, owner: me |

There are no photographs, certificates, third-party icons or fonts. Fonts are the visitor's system fonts.

## Public / private / omitted

| Detail | Class | Reason |
| --- | --- | --- |
| Full name, city (Almaty), university (KBTU) | Public | Needed to present me |
| Major (SITE, Information Systems) | Public | Required content |
| High school: Nazarbayev Intellectual School of Physics and Mathematics, Almaty | Public | Years not published (not provided; not invented) |
| Skillbox UI/UX course, Figma skills | Public | Professional |
| GitHub, Behance, Dprofile profiles and Telegram @em_ulula | Public | Already public professional profiles; Telegram handle published by choice |
| Student ID 22B051210 | Omitted from the site | Required only in the repository name and course files, not shown on the website |
| E-mail address | Omitted | Contact goes through profiles to limit spam |
| Phone number, home address | Private | Never published |
| Grades, GPA, transcripts, documents | Private | Course rule and personal choice |
| Personal photos | Omitted | No need; replaced by own illustration |
| Teammates' names | Omitted from the site | The team project is linked, but no other person is named or shown |

## Permissions

The site does not show photos or personal information of any other person. The team repository "Smart Campus Room Checker" is a public GitHub repository; the site only links to it and describes my own part (tests and reviews). Before release I confirm with the repository owner that linking is fine (status: pending, see 08_checkpoints.md).

## Risk assessment: oversharing, copyright, false claims, bias, account security

- **Oversharing:** the site lists only public, professional facts. An automated check (A13) scans the source for phone numbers and e-mail addresses; it found none.
- **Copyright:** all visuals are my own SVG/CSS; no third-party images, icons, fonts or code libraries are shipped to the browser. LICENSES.md records this.
- **False claims:** the AI assistant drafted the text, so every personal fact that it could not know is marked `FILL:` (shown highlighted on the page and failing check A15 until filled) or `VERIFY` in a code comment. I am responsible for checking each claim before the v1.0 tag.
- **Bias in generated text:** AI text tends to exaggerate ("expert", "passionate"). I kept the wording modest and factual; for example the subjects list shows what I learned, not ratings or grades.
- **Account security:** no passwords, tokens or hosting credentials are in the repository; the InfinityFree and GitHub accounts use their own passwords, kept out of git. The site has no login, so there is nothing to attack on the server side.

## Contact method

Contact is through public professional profiles only: GitHub (https://github.com/aluanamalik), Behance (https://www.behance.net/aluanamalik), Dprofile (https://dprofile.ru/alulu) and Telegram (https://t.me/em_ulula). No phone or e-mail is exposed, and the site has no form, so no visitor data is collected.
