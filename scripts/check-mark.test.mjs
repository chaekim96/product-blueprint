import { test } from "node:test";
import assert from "node:assert/strict";
import { checkMark, mix, readMark } from "./check-mark.mjs";

// A mark built the way the portfolio builds them: three stops from the recipe, an edge highlight, then the drawing.
const mark = ({ base = "#ff3b30", stops, rx = 14, glyphs = '<path d="M20 20h24" stroke="#111110"/>' } = {}) => {
  const [top, mid, bottom] = stops ?? [mix(base, "#ffffff", 0.38), base, mix(base, "#000000", 0.1)];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset=".5" stop-color="${mid}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
<rect width="64" height="64" rx="${rx}" fill="url(#g)"/>
<rect x=".5" y=".5" width="63" height="63" rx="13.5" fill="none" stroke="#ffffff" stroke-opacity=".16"/>
${glyphs}
</svg>`;
};

test("reads the middle stop as the tile and finds the glyph colors, ignoring the edge highlight", () => {
  const m = readMark(mark({ glyphs: '<path stroke="#111110"/>' }));
  assert.equal(m.tile, "#ff3b30");
  assert.equal(m.ink, true);
  assert.equal(m.white, false);
});

test("a good mark passes", () => {
  const r = checkMark(mark({ glyphs: '<path stroke="#111110"/><circle fill="#ffffff"/>' }), { typerace: "#0a84ff" });
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.warnings, []);
});

test("wrong corner radius fails", () => {
  assert.match(checkMark(mark({ rx: 12 })).errors.join(), /rx="14"/);
});

test("a gradient off the recipe fails", () => {
  assert.match(checkMark(mark({ stops: ["#ff9990", "#ff3b30", "#c81e14"] })).errors.join(), /off the recipe/);
});

test("ink below 3:1 fails", () => {
  assert.match(checkMark(mark({ base: "#444444" })).errors.join(), /ink #111110 .* below 3:1/);
});

test("a white spark below 1.8:1 fails", () => {
  const r = checkMark(mark({ base: "#ffd60a", glyphs: '<circle fill="#ffffff"/>' }));
  assert.match(r.errors.join(), /white spark .* below 1\.8:1/);
});

test("a thin paper shape only warns, as on Parallel Prospect Brief", () => {
  const r = checkMark(mark({ base: "#f7b200", glyphs: '<path fill="#f8f8f6"/><path stroke="#111110"/>' }));
  assert.deepEqual(r.errors, []);
  assert.match(r.warnings.join(), /paper shape #f8f8f6 on tile #f7b200 is 1\.74:1/);
});

test("same accent as another build fails, close accent warns", () => {
  assert.match(checkMark(mark(), { tally: "#ff3b30" }).errors.join(), /same as tally/);
  const close = checkMark(mark({ base: "#7c5cff" }), { "task-progress": "#3d5afe" });
  assert.deepEqual(close.errors, []);
  assert.match(close.warnings.join(), /close to task-progress/);
});

test("dark multicolor tiles skip the contrast and accent checks", () => {
  const r = checkMark(mark({ stops: ["#3e3e3d", "#1c1c1b", "#191918"], glyphs: '<path fill="#ff3b30"/>' }), { arcade: "#1c1c1b" });
  assert.deepEqual(r.errors, []);
});
