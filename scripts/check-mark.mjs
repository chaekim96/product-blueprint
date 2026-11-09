#!/usr/bin/env node
// Checks a new build mark against the rules in brand/marks.md, before it lands in the portfolio.
// The same rules as the portfolio's scripts/check-mark-colors.py (the source of truth for shipped marks),
// plus a check that the accent isn't too close to another build's.
// Usage: node scripts/check-mark.mjs <mark.svg> [<brand dir with the other marks>]
// Exits with an error if a rule fails. Warnings don't fail the check.

import { readFileSync, readdirSync } from "node:fs";
import { basename, dirname, join } from "node:path";

const INK = "#111110";     // the drawing on a lit tile
const PAPER = "#f8f8f6";   // a light shape (a page, a tag); also the drawing on a dark tile
const WHITE = "#ffffff";   // the spark
const LIT_TOP = 0.38;      // top stop = accent mixed 38% toward white
const LIT_BOTTOM = 0.10;   // bottom stop = accent mixed 10% toward black
const STOP_TOLERANCE = 2;  // per-channel rounding slack on the gradient stops
const INK_CONTRAST = 3;    // an ink drawing on the tile, the 3:1 bar for graphics
const WHITE_CONTRAST = 1.8; // the white spark on the tile
const SAME_ACCENT = 3;     // CIE76 difference below this counts as the same accent: an error
const CLOSE_ACCENT = 15;   // below this, two accents may be hard to tell apart at 16px: a warning

const hex = (h) => h.replace("#", "").padEnd(6, "0").slice(0, 6);
const rgb = (h) => [0, 2, 4].map((i) => parseInt(hex(h).slice(i, i + 2), 16) / 255);
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const luminance = (h) => { const [r, g, b] = rgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

function lab(h) {
  const [r, g, b] = rgb(h).map(lin);
  const xyz = [(r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047, r * 0.2126 + g * 0.7152 + b * 0.0722, (r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883];
  const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  const [fx, fy, fz] = xyz.map(f);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}
const distance = (a, b) => Math.hypot(...lab(a).map((v, i) => v - lab(b)[i]));
const to255 = (h) => rgb(h).map((c) => Math.round(c * 255));
const mix = (a, b, p) => { const [x, y] = [to255(a), to255(b)]; return "#" + x.map((v, i) => Math.round(v * (1 - p) + y[i] * p).toString(16).padStart(2, "0")).join(""); };
const gap = (a, b) => Math.max(...to255(a).map((v, i) => Math.abs(v - to255(b)[i])));

/** The mark's facts: shape, gradient stops, tile color (the middle stop) and the glyph colors drawn on it. */
export function readMark(svg) {
  const stops = [...svg.matchAll(/stop-color="(#[0-9a-fA-F]{3,6})"/g)].map((m) => m[1].toLowerCase());
  const tile = stops[1] ?? stops[0];
  const body = svg.replace(/<defs>[\s\S]*?<\/defs>/, "").replace(/<rect width="64" height="64"[^>]*\/>/, "").replace(/<rect x="\.5"[^>]*\/>/, ""); // drop the tile and its edge highlight
  const colors = [...body.matchAll(/(?:fill|stroke)="(#[0-9a-fA-F]{3,6})"/g)].map((m) => m[1].toLowerCase());
  return {
    viewBox: /viewBox="0 0 64 64"/.test(svg),
    tileShape: /<rect width="64" height="64" rx="14"/.test(svg),
    stops,
    tile,
    ink: colors.includes(INK),
    paper: colors.includes(PAPER),
    white: colors.includes(WHITE),
  };
}

export { mix };

export function checkMark(svg, others = {}) {
  const m = readMark(svg);
  const errors = [];
  const warnings = [];
  if (!m.viewBox) errors.push("viewBox must be 0 0 64 64");
  if (!m.tileShape) errors.push('tile must be <rect width="64" height="64" rx="14">');
  if (!m.tile) return { mark: m, errors: [...errors, "no tile gradient found"], warnings };
  const dark = luminance(m.tile) < 0.03; // multicolor marks keep a dark tile and recolor their parts
  if (m.stops.length !== 3) errors.push(`tile gradient needs 3 stops, found ${m.stops.length}`);
  else if (!dark) {
    const want = [mix(m.tile, "#ffffff", LIT_TOP), m.tile, mix(m.tile, "#000000", LIT_BOTTOM)];
    const off = Math.max(...want.map((w, i) => gap(w, m.stops[i])));
    if (off > STOP_TOLERANCE) errors.push(`gradient is off the recipe by ${off} (want ${want.join(", ")})`);
  }
  if (!dark) {
    if (m.ink) {
      const r = contrast(INK, m.tile);
      if (r < INK_CONTRAST) errors.push(`ink ${INK} on tile ${m.tile} is ${r.toFixed(2)}:1, below ${INK_CONTRAST}:1`);
    }
    if (m.white) {
      const r = contrast(WHITE, m.tile);
      if (r < WHITE_CONTRAST) errors.push(`white spark on tile ${m.tile} is ${r.toFixed(2)}:1, below ${WHITE_CONTRAST}:1`);
    }
    if (m.paper) {
      const r = contrast(PAPER, m.tile);
      if (r < WHITE_CONTRAST) warnings.push(`paper shape ${PAPER} on tile ${m.tile} is ${r.toFixed(2)}:1, thin at 16px (no hard rule)`);
    }
    if (!m.ink && !m.white && !m.paper) warnings.push("no ink, paper or white drawing found");
  }
  let nearest = null;
  if (!dark) {
    for (const [name, tile] of Object.entries(others)) {
      if (luminance(tile) < 0.03) continue;
      const d = distance(m.tile, tile);
      if (!nearest || d < nearest.d) nearest = { name, tile, d };
    }
    if (nearest && nearest.d < SAME_ACCENT) errors.push(`accent ${m.tile} is the same as ${nearest.name} (${nearest.tile}); every build needs its own`);
    else if (nearest && nearest.d < CLOSE_ACCENT) warnings.push(`accent ${m.tile} is close to ${nearest.name} (${nearest.tile}), difference ${nearest.d.toFixed(1)}; compare them at 16px`);
  }
  return { mark: m, nearest, errors, warnings };
}

function main() {
  const [file, dir = dirname(process.argv[2] ?? ".")] = process.argv.slice(2);
  if (!file) { console.error("Usage: node scripts/check-mark.mjs <mark.svg> [brand dir]"); process.exit(2); }
  const self = basename(file);
  const others = {};
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".svg") && !f.startsWith("work-") && f !== self)) {
    const t = readMark(readFileSync(join(dir, f), "utf8")).tile;
    if (t) others[f.replace(/\.svg$/, "")] = t;
  }
  const r = checkMark(readFileSync(file, "utf8"), others);
  const near = r.nearest ? `, nearest ${r.nearest.name} at ${r.nearest.d.toFixed(1)}` : "";
  console.log(`${self}: tile ${r.mark.tile}${near}`);
  for (const w of r.warnings) console.log(`warn  ${w}`);
  for (const e of r.errors) console.log(`error ${e}`);
  console.log(r.errors.length ? "FAIL" : "PASS");
  process.exit(r.errors.length ? 1 : 0);
}

if (process.argv[1] && import.meta.url.endsWith(basename(process.argv[1]))) main();
