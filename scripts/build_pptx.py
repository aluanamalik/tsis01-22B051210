"""Builds submission/05_presentation.pptx (7 slides) from repository facts."""
import json, csv, pathlib
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
R = pathlib.Path(__file__).resolve().parent.parent
sub = json.loads((R / "submission.json").read_text(encoding="utf-8"))
tests = list(csv.DictReader((R / "docs/tests.csv").open(encoding="utf-8")))
res = json.loads((R / "docs/evidence/auto-check-results.json").read_text(encoding="utf-8"))["results"]
passed = sum(r["result"] == "PASS" for r in res)
tp = sum(t["result"] == "PASS" for t in tests); tf = sum(t["result"] == "FAIL" for t in tests); tpend = len(tests) - tp - tf
INK, CORAL, CREAM = RGBColor(0x1c, 0x1a, 0x22), RGBColor(0xff, 0x6a, 0x4d), RGBColor(0xf5, 0xef, 0xe6)
prs = Presentation(); prs.slide_width, prs.slide_height = Inches(13.333), Inches(7.5)
blank = prs.slide_layouts[6]
def bg(s, c):
    f = s.background.fill; f.solid(); f.fore_color.rgb = c
def text(s, x, y, w, h, lines, size=20, color=INK, bold_first=False):
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h)); tf = tb.text_frame; tf.word_wrap = True
    for i, l in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph(); p.text = l; p.font.size = Pt(size); p.font.color.rgb = color
        p.font.bold = bold_first and i == 0; p.space_after = Pt(8)
    return tb
def slide(title, bullets, img=None):
    s = prs.slides.add_slide(blank); bg(s, CREAM)
    text(s, 0.6, 0.4, 12, 1, [title], 36, CORAL, True)
    text(s, 0.6, 1.5, 7.2 if img else 12, 5.5, ["• " + b for b in bullets], 18)
    if img and (R / img).exists(): s.shapes.add_picture(str(R / img), Inches(8.1), Inches(1.5), height=Inches(5.3))
    return s
s = prs.slides.add_slide(blank); bg(s, INK)
text(s, 0.8, 2.0, 11.5, 1.5, ["Aluana Malik — personal website"], 44, CORAL, True)
text(s, 0.8, 3.3, 11.5, 3, ["TSIS #01 · Vibe-Coded Personal Website · Software Engineering, KBTU", f"Student ID {sub['student_id']} · Vibe-coding tool: {sub['vibe_platform']}", f"Site: {sub['site_url']}", f"Repo: {sub['repo_url']} · tag {sub['release_tag']}"], 20, CREAM)
slide("Development history", ["6 Dec 2026: urgent request → AI read the guide and wrote a structured brief (requirements first)",
      "Iteration 1: page skeleton with 8 sections, trilingual content file, design system and own SVG art",
      "Iteration 2: mobile menu, saved language, accessibility, automated checks, review fixes",
      "Small commits with meaningful messages; exact prompt and first output saved in docs/evidence"], "docs/evidence/first_output.png")
slide("Key features", ["Kazakh, Russian, English: buttons change text, title and <html lang>; choice saved in localStorage",
      "One page, 8 sections: intro, education, subjects, activities, projects, plans, contact, privacy",
      "Original design: serif display type, coral/lilac palette, animations, reduced-motion support",
      "No login, no forms, no cookies; contact only via GitHub, Behance, Dprofile", "~48 KB total, no frameworks or external assets"], "docs/evidence/mobile-375-kk.png")
slide("Design and architecture", ["index.html (structure + data-i18n keys) · style.css (design) · content.js (all text) · app.js (behaviour)",
      "Decision 1: one page with anchors — switcher can never be missing; trade-off: longer page",
      "Decision 2: client-side translation from one file — no drift between languages; trade-off: needs JavaScript",
      "Decision 3: own SVG and system fonts — no licences or tracking; trade-off: less photographic",
      "Mermaid sources: use-case, sequence, component, sitemap, desktop + mobile wireframes"], "docs/diagrams/png/component.png")
slide("Testing and AI review", [f"Automated (puppeteer-core + Chrome): {passed}/{len(res)} checks pass in the latest run",
      f"tests.csv: {len(tests)} tests, every AC covered — {tp} PASS, {tf} FAIL, {tpend} pending (hosted site / other person)",
      "Agentic review: 3 accepted, 1 corrected, 3 rejected (e.g. no-JS visibility fix, meta CSP instead of .htaccess)",
      "Six real AI exchanges: planning, implementation, testing, debugging, refactoring, review"])
slide("Challenges", ["Very short time: required markers and checks first, polish later",
      "Behance blocks automated link checks (403/400) — moved to an honest manual test",
      "AI cannot know personal facts — marked FILL: instead of inventing them",
      "Hidden-content bug without JavaScript found by review and fixed",
      "Free hosting limits: no guaranteed custom headers, security check page"])
slide("Summary", ["Requirements → design → code → tests → review → launch are traceable through IDs (FR/NFR/US/AC → T-xx)",
      "Privacy first: no phone, address, grades, documents or other people's data",
      "Pending (stated honestly): hosted-site tests, manual test with another person, teacher checkpoints",
      "Next: a Figma case-study page and a data dashboard project"])
out = R / "submission/05_presentation.pptx"; prs.save(out); print("built", out.relative_to(R), len(prs.slides), "slides")
