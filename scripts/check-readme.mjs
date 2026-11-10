#!/usr/bin/env node
// Checks build READMEs against brand/readme.md.
// Usage: node scripts/check-readme.mjs <repo dir> [<repo dir> ...]
// Prints one line per finding and a summary table. Exits 1 if any repo has an error.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { basename, join } from "node:path";

export const HYPE = ["revolutionary", "seamless", "leverage", "unlock", "game-changing", "cutting-edge", "empower"];
const ADDON = /claude code|plugin|statusline|status line|\/plugin install|npx skills|ollama|notebook|\.ipynb/i;

export function checkReadme(text, { exists = () => true, hasPrd = false } = {}) {
  const errors = [];
  const warnings = [];
  const lines = text.split("\n");
  const head = lines.slice(0, 15).join("\n");

  if (!/header-light\.png/.test(head) || !/header-dark\.png/.test(head)) errors.push("header: no branded light/dark header in the first lines");

  const tryLive = text.match(/\*\*\[Try it live →\]\((https?:[^)]+)\)\*\*/);
  const liveDup = /^\*\*Live(?: app)?:\*\*/im.test(text);
  if (tryLive && liveDup) warnings.push("live link: has both 'Try it live' and a second 'Live:' line");
  if (!tryLive && !ADDON.test(text)) warnings.push("live link: no 'Try it live →' line (fine only if there's no web app)");

  const shots = lines.findIndex((l) => /^##\s+.*screenshot/i.test(l));
  if (shots < 0) warnings.push("screenshots: no '## Screenshots' section");
  for (const m of text.matchAll(/(?:src|srcset)="([^"]+)"|!\[[^\]]*\]\(([^)\s]+)/g)) {
    const p = m[1] ?? m[2];
    if (/^https?:|^data:/.test(p)) continue;
    if (!exists(p)) errors.push(`image missing: ${p}`);
  }
  for (const m of text.matchAll(/<img\b[^>]*>/g)) {
    if (/seal\.svg/.test(m[0])) continue;
    if (!/alt="[^"]{8,}"/.test(m[0])) warnings.push(`image without useful alt text: ${m[0].slice(0, 70)}`);
  }

  const tail = lines.slice(-6).join("\n");
  if (!/seal\.svg/.test(tail) || !/chaekim\.vercel\.app/.test(tail)) errors.push("footer: no build signature at the end");
  else if (!/<sub>a Chae Kim build<\/sub>/.test(tail)) warnings.push("footer: write 'a Chae Kim build' (lowercase), as in the README pattern");

  if (!/^##\s+(known issues|known limitations|limitations|roadmap|status|next|product milestones|next steps)/im.test(text)) warnings.push("status: no Known issues / Roadmap / Limitations section");

  const dashes = lines.map((l, i) => (l.includes("—") ? i + 1 : 0)).filter(Boolean);
  if (dashes.length) warnings.push(`voice: ${dashes.length} em dash${dashes.length > 1 ? "es" : ""} (lines ${dashes.slice(0, 8).join(", ")}${dashes.length > 8 ? ", ..." : ""})`);
  const hype = HYPE.filter((w) => new RegExp(`\\b${w}`, "i").test(text));
  if (hype.length) warnings.push(`voice: hype words: ${hype.join(", ")}`);

  if (/Welcome to your Lovable project|Run and deploy your AI Studio app/.test(text)) errors.push("boilerplate: README is still the builder's starter text");
  if (!hasPrd) warnings.push("prd: no docs/product-brief.md");
  return { errors, warnings, live: tryLive?.[1] ?? null };
}

function main() {
  const dirs = process.argv.slice(2);
  if (!dirs.length) { console.error("Usage: node scripts/check-readme.mjs <repo dir> [...]"); process.exit(2); }
  let failed = 0;
  const rows = [];
  for (const dir of dirs) {
    const name = basename(dir.replace(/\/$/, ""));
    const file = readdirSync(dir).find((f) => /^readme\.md$/i.test(f));
    if (!file) { console.log(`${name}: error no README.md`); failed++; rows.push([name, 1, 0]); continue; }
    const docs = join(dir, "docs");
    const hasPrd = existsSync(join(docs, "product-brief.md"));
    const r = checkReadme(readFileSync(join(dir, file), "utf8"), { exists: (p) => existsSync(join(dir, p)), hasPrd });
    for (const e of r.errors) console.log(`${name}: error ${e}`);
    for (const w of r.warnings) console.log(`${name}: warn  ${w}`);
    if (r.errors.length) failed++;
    rows.push([name, r.errors.length, r.warnings.length]);
  }
  console.log("\n| Repo | Errors | Warnings |\n| --- | --- | --- |");
  for (const [n, e, w] of rows) console.log(`| ${n} | ${e} | ${w} |`);
  console.log(failed ? `\n${failed} of ${dirs.length} READMEs fail` : `\nAll ${dirs.length} READMEs pass`);
  process.exit(failed ? 1 : 0);
}

if (process.argv[1] && import.meta.url.endsWith(basename(process.argv[1]))) main();
