import { test } from "node:test";
import assert from "node:assert/strict";
import { checkReadme } from "./check-readme.mjs";

const good = `<a href="https://x.vercel.app">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/readme/header-dark.png">
  <img src="brand/readme/header-light.png" alt="X: doing one thing well.">
</picture>
</a>

**[Try it live →](https://x.vercel.app)**

X helps you do the thing.

## Screenshots

<img src="docs/shot.png" alt="The main screen with sample data">

## Known issues

- None tested on Safari yet.

---

<p align="center"><a href="https://chaekim.vercel.app"><img src="brand/readme/seal.svg" width="10" height="10" alt=""> <sub>a Chae Kim build</sub></a></p>
`;

test("a README in the house pattern passes clean", () => {
  const r = checkReadme(good, { hasPrd: true });
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.warnings, []);
  assert.equal(r.live, "https://x.vercel.app");
});

test("builder boilerplate and a missing header fail", () => {
  const r = checkReadme("# Welcome to your Lovable project\n\nSteps...", { hasPrd: true });
  assert.match(r.errors.join(), /header/);
  assert.match(r.errors.join(), /boilerplate/);
  assert.match(r.errors.join(), /footer/);
});

test("missing image files fail", () => {
  const r = checkReadme(good, { hasPrd: true, exists: (p) => !p.includes("shot.png") });
  assert.match(r.errors.join(), /image missing: docs\/shot\.png/);
});

test("em dashes, hype words, a second live line and capitalized signature warn", () => {
  const text = good.replace("X helps you do the thing.", "X is seamless — really.\n\n**Live:** https://x.vercel.app").replace("a Chae Kim build", "A Chae Kim build");
  const w = checkReadme(text, { hasPrd: true }).warnings.join("\n");
  assert.match(w, /1 em dash/);
  assert.match(w, /hype words: seamless/);
  assert.match(w, /both 'Try it live'/);
  assert.match(w, /lowercase/);
});

test("no PRD warns", () => {
  assert.match(checkReadme(good).warnings.join(), /product-brief/);
});
