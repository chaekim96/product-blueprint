import { test } from "node:test";
import assert from "node:assert/strict";
import { checkMark, readMark } from "./check-mark.mjs";

const mark = ({ top = "#ff7a70", mid = "#ff3b30", bottom = "#c81e14", rx = 14, glyphs = '<path d="M20 20h24" stroke="#111110"/>' } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset=".5" stop-color="${mid}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
<rect width="64" height="64" rx="${rx}" fill="url(#g)"/>
${glyphs}
</svg>`;

test("reads the middle stop as the tile and sorts glyph colors", () => {
  const m = readMark(mark({ glyphs: '<path stroke="#111110"/><circle fill="#f8f8f6"/>' }));
  assert.equal(m.tile, "#ff3b30");
  assert.deepEqual(m.ink, ["#111110"]);
  assert.deepEqual(m.white, ["#f8f8f6"]);
});

test("a good mark passes", () => {
  const r = checkMark(mark(), { typerace: "#0a84ff" });
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.warnings, []);
});

test("wrong corner radius fails", () => {
  assert.match(checkMark(mark({ rx: 12 })).errors.join(), /rx="14"/);
});

test("ink below 3:1 fails", () => {
  const r = checkMark(mark({ top: "#555", mid: "#333333", bottom: "#222" }));
  assert.match(r.errors.join(), /ink #111110 .* below 3:1/);
});

test("white below 1.8:1 fails, as on the amber tile", () => {
  const r = checkMark(mark({ mid: "#f7b200", glyphs: '<path fill="#f8f8f6"/>' }));
  assert.match(r.errors.join(), /white #f8f8f6 on tile #f7b200 is 1\.74:1/);
});

test("same accent as another build fails, close accent warns", () => {
  assert.match(checkMark(mark(), { tally: "#ff3b30" }).errors.join(), /same as tally/);
  const close = checkMark(mark({ mid: "#7c5cff" }), { "task-progress": "#3d5afe" });
  assert.deepEqual(close.errors, []);
  assert.match(close.warnings.join(), /close to task-progress/);
});

test("dark multicolor tiles skip the accent check", () => {
  const r = checkMark(mark({ top: "#222", mid: "#111111", bottom: "#000", glyphs: '<path fill="#ff3b30"/>' }), { arcade: "#111111" });
  assert.deepEqual(r.errors, []);
});
