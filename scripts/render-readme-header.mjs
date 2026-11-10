#!/usr/bin/env node
// Renders a build's README header (brand/readme/header-light.png and header-dark.png, 2560 x 640),
// matching the headers already in the build repos.
// Usage: node scripts/render-readme-header.mjs <mark.svg> <Name> "<Outcome sentence.>" <LABEL> <out dir>
// LABEL is PRODUCT, TOOL or STUDY. Needs Playwright (chromium) and `npm install` here for the Poppins font.

import { readFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const [markPath, name, tagline, label = "PRODUCT", outDir = "brand/readme"] = process.argv.slice(2);
if (!markPath || !name || !tagline) {
  console.error('Usage: node scripts/render-readme-header.mjs <mark.svg> <Name> "<Outcome.>" <PRODUCT|TOOL|STUDY> <out dir>');
  process.exit(2);
}
const { chromium } = require("playwright");
const fonts = join(dirname(require.resolve("@fontsource/poppins/package.json")), "files");
const font = (w) => readFileSync(join(fonts, `poppins-latin-${w}-normal.woff2`)).toString("base64");
const mark = readFileSync(markPath, "utf8").replace(/<\?xml[^>]*>/, "");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const themes = {
  light: { bg: "#f7f7f5", edge: "#e3e3df", name: "#111110", tag: "#5d5c57", label: "#3c3b38" },
  dark: { bg: "#111110", edge: "#2a2a28", name: "#f8f8f6", tag: "#a8a7a0", label: "#c9c8c2" },
};

mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
for (const [theme, c] of Object.entries(themes)) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 320 }, deviceScaleFactor: 2 });
  await page.setContent(`<style>
@font-face{font-family:P;font-weight:400;src:url(data:font/woff2;base64,${font(400)})}
@font-face{font-family:P;font-weight:600;src:url(data:font/woff2;base64,${font(600)})}
html,body{margin:0;background:transparent}
.c{position:relative;width:1278px;height:318px;border:1px solid ${c.edge};border-radius:19px;background:${c.bg};overflow:hidden}
.m{position:absolute;left:64px;top:55px;width:120px;height:120px}.m svg{width:120px;height:120px;display:block}
.n{position:absolute;left:215.5px;top:71.5px;font:600 86px/1 P;color:${c.name};letter-spacing:-0.01em}
.t{position:absolute;left:64px;top:213px;font:400 32px/1 P;color:${c.tag}}
.l{position:absolute;right:63px;top:66px;font:600 15px/1 'JetBrains Mono',monospace;letter-spacing:.17em;color:${c.label}}
</style><div class="c"><div class="m">${mark}</div><div class="n">${esc(name)}</div><div class="t">${esc(tagline)}</div><div class="l">${esc(label)}</div></div>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(outDir, `header-${theme}.png`), omitBackground: true });
  await page.close();
}
await browser.close();
console.log(`wrote ${outDir}/header-light.png and header-dark.png`);
