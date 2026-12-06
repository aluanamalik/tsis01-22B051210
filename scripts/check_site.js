// Automated site checks (puppeteer-core + local Chrome).
// Usage: node scripts/check_site.js [baseUrl]   (default: serves ./src on http://127.0.0.1:8765)
// Writes docs/evidence/auto-check-results.json and screenshots in docs/evidence/.
const path = require("path");
const fs = require("fs");
const http = require("http");
const puppeteer = require("puppeteer-core");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");
const EVD = path.join(ROOT, "docs", "evidence");
const CHROME = process.env.CHROME || "/usr/bin/google-chrome";
const SECTIONS = ["intro", "education", "subjects", "activities", "projects", "plans", "contact", "privacy"];
const results = [];
const rec = (id, name, ok, detail) => { results.push({ id, name, result: ok ? "PASS" : "FAIL", detail }); console.log((ok ? "PASS " : "FAIL ") + id + " " + name + (detail ? " — " + detail : "")); };

function serve() {
  const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "application/javascript", ".svg": "image/svg+xml", ".png": "image/png" };
  return new Promise(r => {
    const s = http.createServer((q, res) => {
      let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
      const f = path.join(SRC, p);
      if (!f.startsWith(SRC) || !fs.existsSync(f)) { res.writeHead(404); return res.end("404"); }
      res.writeHead(200, { "Content-Type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
    }).listen(8765, "127.0.0.1", () => r(s));
  });
}

(async () => {
  const external = process.argv[2];
  const server = external ? null : await serve();
  const BASE = external || "http://127.0.0.1:8765/";
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--lang=en-US"] });
  try {
    const page = await browser.newPage();
    const failed = [], errors = [], insecure = [];
    page.on("requestfailed", r => failed.push(r.url()));
    page.on("response", r => { if (r.status() >= 400) failed.push(r.status() + " " + r.url()); });
    page.on("request", r => { if (r.url().startsWith("http://") && !r.url().startsWith("http://127.0.0.1")) insecure.push(r.url()); });
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });

    await page.setViewport({ width: 1366, height: 860 });
    await page.goto(BASE, { waitUntil: "networkidle0" });

    // A1 meta
    const meta = await page.evaluate(() => ({
      charset: (document.querySelector("meta[charset]") || {}).getAttribute ? document.querySelector("meta[charset]").getAttribute("charset").toLowerCase() : null,
      viewport: !!document.querySelector('meta[name="viewport"]'), title: document.title }));
    rec("A01", "meta charset utf-8, viewport, meaningful title", meta.charset === "utf-8" && meta.viewport && meta.title.length > 10, JSON.stringify(meta));

    // A2 sections
    const secs = await page.evaluate(s => s.filter(x => !document.querySelector('[data-section="' + x + '"]')), SECTIONS);
    rec("A02", "all 8 data-section blocks present", secs.length === 0, secs.length ? "missing: " + secs.join(",") : "8/8 found");

    // A3 language switching
    const langInfo = {};
    let langOk = true;
    for (const l of ["kk", "ru", "en"]) {
      await page.click('[data-testid="lang-' + l + '"]');
      await new Promise(r => setTimeout(r, 300));
      const st = await page.evaluate(() => ({ lang: document.documentElement.lang, title: document.title, h2: document.querySelector("#education h2").textContent, firstEdu: document.querySelector("#education .tl-item h3").textContent }));
      langInfo[l] = st; if (st.lang !== l) langOk = false;
      await page.screenshot({ path: path.join(EVD, "desktop-" + l + ".png") });
    }
    const distinct = new Set(Object.values(langInfo).map(x => x.title)).size === 3 && new Set(Object.values(langInfo).map(x => x.h2)).size === 3;
    rec("A03", "lang-kk/ru/en buttons change <html lang>, title and text", langOk && distinct, JSON.stringify(langInfo));

    // A4 persistence
    await page.click('[data-testid="lang-ru"]');
    await page.reload({ waitUntil: "networkidle0" });
    const persisted = await page.evaluate(() => [document.documentElement.lang, localStorage.getItem("am-lang")]);
    rec("A04", "language persists after reload (localStorage)", persisted[0] === "ru" && persisted[1] === "ru", persisted.join(" / "));

    // A5 Kazakh specific characters render in kk
    await page.click('[data-testid="lang-kk"]');
    const kkChars = await page.evaluate(() => /[әғқңөұүһі]/i.test(document.body.innerText));
    rec("A05", "Kazakh letters (ә ғ қ ң ө ұ ү і) present in kk version", kkChars, "");

    // A6 images alt
    const noAlt = await page.evaluate(() => [...document.images].filter(i => !i.alt || !i.alt.trim()).map(i => i.src));
    const imgCount = await page.evaluate(() => document.images.length);
    rec("A06", "every <img> has non-empty alt", noAlt.length === 0, imgCount + " images, missing alt: " + noAlt.length);

    // A7 internal anchors
    const anchors = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute("href")).filter(h => h.length > 1 && !document.getElementById(h.slice(1))));
    rec("A07", "all in-page links point to existing ids", anchors.length === 0, anchors.length ? anchors.join(",") : "ok");

    // A8 mobile 375 no horizontal scroll + menu
    await page.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });
    await page.reload({ waitUntil: "networkidle0" });
    const mob = {};
    for (const l of ["kk", "ru", "en"]) {
      await page.click('[data-testid="lang-' + l + '"]'); await new Promise(r => setTimeout(r, 250));
      mob[l] = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
      await page.screenshot({ path: path.join(EVD, "mobile-375-" + l + ".png") });
    }
    const noScroll = Object.values(mob).every(x => x.sw <= x.cw);
    rec("A08", "375 px wide: no horizontal scroll in kk/ru/en", noScroll, JSON.stringify(mob));

    const langsVisible = await page.evaluate(() => ["kk", "ru", "en"].every(l => { const b = document.querySelector('[data-testid="lang-' + l + '"]'); const r = b.getBoundingClientRect(); return r.width > 0 && r.right <= window.innerWidth; }));
    await page.click('[data-testid="menu"]'); await new Promise(r => setTimeout(r, 400));
    const menuOpen = await page.evaluate(() => document.getElementById("site-nav").classList.contains("open") && document.querySelector('[data-testid="menu"]').getAttribute("aria-expanded") === "true");
    await page.screenshot({ path: path.join(EVD, "mobile-375-menu.png") });
    await page.click('#site-nav a[href="#projects"]'); await new Promise(r => setTimeout(r, 400));
    const menuClosed = await page.evaluate(() => !document.getElementById("site-nav").classList.contains("open"));
    rec("A09", "mobile: language buttons visible, menu opens and closes on link tap", langsVisible && menuOpen && menuClosed, JSON.stringify({ langsVisible, menuOpen, menuClosed }));

    // A10 network + console
    rec("A10", "no failed requests, no console/JS errors", failed.length === 0 && errors.length === 0, JSON.stringify({ failed, errors }));
    rec("A11", "no insecure http:// requests at runtime", insecure.length === 0, insecure.join(", ") || "none");

    // A12 source scan for http:// assets
    const files = []; (function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : files.push(p); } })(SRC);
    const httpHits = [];
    files.filter(f => /\.(html|css|js)$/.test(f)).forEach(f => { const t = fs.readFileSync(f, "utf8"); (t.match(/["'(]http:\/\/[^"')\s]+/g) || []).forEach(m => httpHits.push(path.relative(ROOT, f) + ": " + m)); });
    rec("A12", "no http:// URLs in src/ HTML/CSS/JS (SVG xmlns ignored)", httpHits.length === 0, httpHits.join("; ") || "none");

    // A13 privacy scan
    const all = files.filter(f => /\.(html|js)$/.test(f)).map(f => fs.readFileSync(f, "utf8")).join("\n");
    const phone = all.match(/\+?7[\s-]?\(?7\d{2}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/g);
    const email = all.match(/[\w.+-]+@[\w-]+\.[\w.]+/g);
    rec("A13", "no phone numbers or e-mail addresses in site source", !phone && !email, JSON.stringify({ phone, email }));

    // A14 external links respond
    const ext = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="http"]')].map(a => a.href))]);
    const extRes = [];
    for (const u of ext) {
      let st = "ERR";
      try { const r = await fetch(u, { method: "GET", redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) Chrome/120 Safari/537.36" } }); st = r.status; } catch (e) { st = "ERR " + e.message; }
      let via = "node fetch";
      if (st === 403 || st === 429) {
        // Some sites (e.g. Behance) block scripted requests; retry in the real browser.
        const p2 = await browser.newPage();
        try { const r2 = await p2.goto(u, { waitUntil: "domcontentloaded", timeout: 30000 }); st = r2 ? r2.status() : "ERR"; via = "chrome"; } catch (e) { st = "ERR " + e.message; via = "chrome"; }
        await p2.close();
      }
      extRes.push({ url: u, https: u.startsWith("https://"), status: st, via });
    }
    // Behance blocks automated clients (403 to fetch, 400 to headless Chrome from a server IP),
    // so it is reported separately and must be checked by hand in a normal browser (tests.csv T-19).
    const BOT_BLOCKED = ["www.behance.net"];
    const auto = extRes.filter(x => !BOT_BLOCKED.includes(new URL(x.url).hostname));
    const manual = extRes.filter(x => BOT_BLOCKED.includes(new URL(x.url).hostname));
    rec("A14", "external links use https and respond (status < 400); bot-blocked hosts listed for manual check",
      extRes.every(x => x.https) && auto.every(x => typeof x.status === "number" && x.status < 400),
      JSON.stringify({ checked: auto, manualCheckNeeded: manual }));

    // A15 placeholders
    const fills = (fs.readFileSync(path.join(SRC, "js", "content.js"), "utf8").match(/"FILL:[^"]*"/g) || []).length;
    rec("A15", "no unfilled FILL: placeholders left in content.js", fills === 0, fills + " placeholder strings left");

    // A17 page weight (NFR-06)
    const bytes = files.reduce((n, f) => n + fs.statSync(f).size, 0);
    rec("A17", "total size of src/ under 200 KB, no external requests", bytes < 200 * 1024, (bytes / 1024).toFixed(1) + " KB in " + files.length + " files");

    // A18 content visible without JavaScript
    const p3 = await browser.newPage(); await p3.setJavaScriptEnabled(false); await p3.setViewport({ width: 1366, height: 860 });
    await p3.goto(BASE, { waitUntil: "load" });
    const op = await p3.evaluate(() => getComputedStyle(document.querySelector("h1")).opacity);
    await p3.close();
    rec("A18", "hero text visible with JavaScript disabled", op === "1", "h1 opacity: " + op);

    // A16 keyboard: skip link
    await page.setViewport({ width: 1366, height: 860 });
    await page.goto(BASE, { waitUntil: "networkidle0" });
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => document.activeElement && document.activeElement.className);
    rec("A16", "first Tab focuses the skip-to-content link", focused === "skip", "focused: " + focused);

    // Full-page screenshot for evidence
    await page.click('[data-testid="lang-en"]');
    await page.evaluate(() => document.querySelectorAll(".reveal").forEach(n => n.classList.add("in")));
    await page.screenshot({ path: path.join(EVD, "full-page-en.png"), fullPage: true });
  } finally {
    await browser.close(); if (server) server.close();
  }
  const out = { date: new Date().toISOString(), base: external || "local src/ via node http server", chrome: CHROME, results };
  fs.writeFileSync(path.join(EVD, "auto-check-results.json"), JSON.stringify(out, null, 2));
  const fails = results.filter(r => r.result === "FAIL").length;
  console.log("\n" + (results.length - fails) + "/" + results.length + " passed");
})();
