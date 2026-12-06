// One-off: screenshot of the first usable render (T4 evidence).
const puppeteer = require("puppeteer-core"); const path = require("path");
(async () => { const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage(); await p.setViewport({ width: 1366, height: 860 });
  await p.goto("file://" + path.resolve(__dirname, "../src/index.html"), { waitUntil: "load" }); await new Promise(r => setTimeout(r, 1200));
  await p.screenshot({ path: path.resolve(__dirname, "../docs/evidence/first_output.png") }); await b.close(); })();
