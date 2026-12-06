// Builds submission/01_Report.pdf and submission/03_AI_Evidence.pdf from the Markdown/CSV sources.
const fs = require("fs"), path = require("path");
const { marked } = require("marked");
const puppeteer = require("puppeteer-core");
const ROOT = path.resolve(__dirname, "..");
const rd = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function csvParse(t) {
  const rows = []; let row = [], cur = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"' && t[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
    else if (c === '"') q = true; else if (c === ",") { row.push(cur); cur = ""; }
    else if (c === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; } else if (c !== "\r") cur += c;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows;
}
const csvTable = f => { const r = csvParse(rd(f)); return "<table><thead><tr>" + r[0].map(h => "<th>" + esc(h) + "</th>").join("") + "</tr></thead><tbody>" + r.slice(1).map(x => "<tr>" + x.map(c => "<td>" + esc(c) + "</td>").join("") + "</tr>").join("") + "</tbody></table>"; };
const img = (f, cap, w) => fs.existsSync(path.join(ROOT, f)) ? `<figure><img src="file://${path.join(ROOT, f)}" style="max-width:${w || 100}%"><figcaption>${esc(cap)}</figcaption></figure>` : "";
// make relative md links/images absolute file paths
const md = (f) => marked.parse(rd(f).replace(/^---[\s\S]*?---\n/, m => "```\n" + m.replace(/^---\n|---\n$/g, "") + "```\n"));

const css = `body{font:11pt/1.5 "DejaVu Sans",Arial,sans-serif;color:#1c1a22;margin:0}
h1{font-size:22pt;color:#d9452a;border-bottom:2px solid #d9452a;padding-bottom:4px;page-break-before:always;margin-top:0}
h1.first{page-break-before:avoid} h2{font-size:14pt;margin-top:18px;color:#1c1a22} h3{font-size:12pt}
table{border-collapse:collapse;width:100%;font-size:8pt;margin:8px 0;page-break-inside:auto} th,td{border:1px solid #bbb;padding:3px 5px;vertical-align:top;text-align:left;word-break:break-word} th{background:#f5efe6}
tr{page-break-inside:avoid} code,pre{font-family:"DejaVu Sans Mono",monospace;font-size:8pt} pre{background:#f6f6f6;padding:8px;white-space:pre-wrap;word-break:break-word;border-radius:4px}
blockquote{border-left:3px solid #b8a5ff;margin:8px 0;padding:2px 12px;color:#333;background:#faf8ff}
figure{margin:10px 0;text-align:center;page-break-inside:avoid} figure img{border:1px solid #ddd} figcaption{font-size:9pt;color:#666}
.cover{text-align:center;padding-top:180px} .cover h1{border:0;font-size:30pt;page-break-before:avoid} .cover p{font-size:13pt}
.grid{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.grid figure{width:31%}`;

async function pdf(html, out) {
  const tmp = path.join(ROOT, "build-tmp"); fs.mkdirSync(tmp, { recursive: true });
  const hf = path.join(tmp, path.basename(out) + ".html"); fs.writeFileSync(hf, `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`);
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--allow-file-access-from-files"] });
  const p = await b.newPage(); await p.goto("file://" + hf, { waitUntil: "networkidle0" });
  await p.pdf({ path: out, format: "A4", margin: { top: "16mm", bottom: "16mm", left: "14mm", right: "14mm" }, printBackground: true,
    displayHeaderFooter: true, headerTemplate: "<span></span>", footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#888">Aluana Malik · 22B051210 · TSIS #01 · <span class="pageNumber"></span>/<span class="totalPages"></span></div>' });
  await b.close(); console.log("built", path.relative(ROOT, out));
}

(async () => {
  const sub = JSON.parse(rd("submission.json"));
  const cover = (t) => `<div class="cover"><h1>${t}</h1><p>TSIS #01 — Vibe-Coded Personal Website<br>Software Engineering, KBTU</p><p><b>${esc(sub.full_name)}</b> (Алуана Малик)<br>Student ID ${esc(sub.student_id)} · Group: ${esc(sub.group || "FILL")}</p><p>Website: ${esc(sub.site_url)}<br>Repository: ${esc(sub.repo_url)}<br>Release: ${esc(sub.release_tag)} · Vibe-coding tool: ${esc(sub.vibe_platform)}</p><p style="font-size:10pt;color:#666">Built from the Markdown and CSV sources in the repository by scripts/build_pdf.js</p></div>`;
  const tag = (h, first) => h.replace("<h1>", first ? '<h1 class="first">' : "<h1>");
  let r = cover("Report");
  r += tag(md("docs/01_requirements.md")) + "<h2>requirements.csv</h2>" + csvTable("docs/requirements.csv");
  r += tag(md("docs/02_content_privacy.md"));
  r += tag(md("docs/03_design.md"));
  r += "<h2>Diagrams (rendered from the Mermaid sources)</h2>" +
    img("docs/diagrams/png/sitemap.png", "Sitemap", 90) + img("docs/diagrams/png/wireframe-desktop.png", "Desktop wireframe", 90) +
    img("docs/diagrams/png/wireframe-mobile.png", "Mobile wireframe (375 px)", 45) + img("docs/diagrams/png/use-case.png", "Use-case diagram", 95) +
    img("docs/diagrams/png/sequence-language-switch.png", "Sequence diagram: language switching", 95) + img("docs/diagrams/png/component.png", "Component diagram", 95);
  r += tag(md("docs/04_testing.md")) + "<h2>Traceability: tests.csv</h2>" + csvTable("docs/tests.csv");
  r += '<h2>Screenshots from the automated run</h2><div class="grid">' + ["kk", "ru", "en"].map(l => img("docs/evidence/desktop-" + l + ".png", "Desktop " + l)).join("") + "</div>" +
    '<div class="grid">' + ["kk", "ru", "en"].map(l => img("docs/evidence/mobile-375-" + l + ".png", "375 px " + l, 70)).join("") + img("docs/evidence/mobile-375-menu.png", "375 px menu", 70) + "</div>";
  r += tag(md("docs/05_ai_review.md"));
  r += tag(md("docs/06_deployment.md")) + img("docs/evidence/deployed-desktop.png", "Hosted site, desktop") + img("docs/evidence/deployed-mobile.png", "Hosted site, mobile", 40);
  r += tag(md("docs/07_reflection.md"));
  r += tag(md("docs/08_checkpoints.md"));
  r += "<h1>Evidence: initial prompt and first usable output</h1>" + marked.parse(rd("docs/evidence/initial_prompt.md").replace(/^# .*\n/, "")) + img("docs/evidence/first_output.png", "First usable output (first local render)");
  await pdf(r, path.join(ROOT, "submission/01_Report.pdf"));

  let a = cover("AI Evidence");
  a += tag(md("docs/05_ai_review.md"));
  for (const f of fs.readdirSync(path.join(ROOT, "ai")).filter(f => /^exchange-\d+\.md$/.test(f)).sort())
    a += `<h1>AI exchange ${f.match(/\d+/)[0]}</h1>` + md("ai/" + f);
  await pdf(a, path.join(ROOT, "submission/03_AI_Evidence.pdf"));
})();
