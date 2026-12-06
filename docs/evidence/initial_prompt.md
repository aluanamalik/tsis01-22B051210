# Exact initial prompt (T4 evidence)

Tool: Grok Bot (AI assistant, agentic mode with a Linux workspace). Date: 2026-12-06, about 21:11 (UTC+5).

## 1. My request to the assistant (exact text, Russian)

> помоги срочно сделать этот проект у меня осталось очень мало времени

(Translation: "help me urgently do this project, I have very little time left".) Attached: the course template `tsis01-StudentID.zip`, `SubmissionGuide.pdf`, `Lesson14_TSIS01.pdf` and a screenshot of the assignment.

## 2. Task brief the assistant built from my request and the attached files (exact text given to the build agent)

> URGENT, deadline today 2026-12-06 23:59 UTC+5 (it's ~21:15 now). Build a KBTU "TSIS #01 Vibe-Coded Personal Website" submission for student Aluana Malik (Алуана Малик, ID 22B051210, GitHub aluanamalik, KBTU student, UI/UX designer who finished a Skillbox course, designs landing pages and web/mobile interfaces in Figma, Behance https://www.behance.net/aluanamalik, Dprofile https://dprofile.ru/alulu, based in Almaty, studying AI-Driven Software Engineering, interested in data analytics/data engineering).
>
> Sources in /workspace/tsis01-src: SubmissionGuide.txt (READ FULLY — exact required structure, file formats, data-testid rules), Lesson14_TSIS01.txt (slides, T1–T8 task details, read it), template/tsis01-StudentID/ (course template, keep its files/headings/keys and fill them).
>
> Work in /workspace/tsis01-22B051210 (copy the template there, git init, branch main). Commit regularly with meaningful messages (many small commits, not one big one) ...
>
> 1. Site in src/ (static HTML/CSS/JS, uploadable to InfinityFree htdocs): original, beautiful, designer-quality personal site with animations; kk/ru/en with buttons data-testid="lang-kk"/"lang-ru"/"lang-en" on every page (if in mobile menu, its button data-testid="menu"), switching changes <html lang>; sections data-section intro, education, subjects, activities, projects, plans, contact, privacy; meta charset utf-8, viewport, meaningful title; all images alt; no horizontal scroll at 375px; no http:// assets, no external broken links; persist language in localStorage. No phone, address, grades, documents. Contact = GitHub/Behance/Dprofile links only. Personal details (high school, interests, achievements, completed subjects, activities, future plans) ... put clearly marked placeholders in ONE data file (e.g. src/js/content.js with all three languages) ... No auth (has_auth false). Use no third-party images unless licensed and listed in LICENSES.md (prefer CSS/SVG made by you).
> 2. Docs per guide: README.md, AGENTS.md, LICENSES.md, submission.json ..., docs/01–08 md, requirements.csv (≥8 FR, ≥6 NFR, ≥6 US each with AC, ≥2 iterations, exact column format), tests.csv (≥12 tests, every AC covered, exact columns), diagrams/ (.mmd ...), docs/05_ai_review.md table (≥3 accepted, 1 corrected, 1 rejected), 07_reflection.md 400–600 words. Run real automated checks ... and record REAL results only. ...
> 3. ai/exchange-01..06.md: must be REAL exchanges ...
> 4. submission/: 01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, 05_presentation.pptx ... Make a build script ...
>
> Don't create the GitHub repo or deploy — I handle that.

(Passages marked "..." are shortened only where they repeat file-format rules already in the Submission Guide; nothing about the site was left out.)
