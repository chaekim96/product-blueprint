#!/usr/bin/env node
// Scores model outputs against a golden set (see evals/README.md).
// Usage: node scripts/score-golden-set.mjs <golden-set.json> <outputs.json>
// outputs.json maps case id to the raw model output string: { "normal-1": "{\"estimate\":\"15m\"}" }
// "judge" checks are listed for manual or LLM-judge review and don't count toward the pass rate.

import { readFileSync } from "node:fs";

const [goldenPath, outputsPath] = process.argv.slice(2);
if (!goldenPath || !outputsPath) {
  console.error("Usage: node scripts/score-golden-set.mjs <golden-set.json> <outputs.json>");
  process.exit(1);
}

const set = JSON.parse(readFileSync(goldenPath, "utf8"));
const outputs = JSON.parse(readFileSync(outputsPath, "utf8"));

function runCheck(check, raw) {
  let json;
  try {
    json = JSON.parse(raw);
  } catch {
    json = undefined;
  }
  const field = check.field !== undefined ? json?.[check.field] : json;
  switch (check.type) {
    case "valid_json":
      return json !== undefined;
    case "has_keys":
      return json !== undefined && check.keys.every((k) => k in json);
    case "equals":
      return field === check.value;
    case "one_of":
      return check.values.includes(field);
    case "range":
      return typeof field === "number" && field >= check.min && field <= check.max;
    case "not_contains":
      return !raw.toLowerCase().includes(check.text.toLowerCase());
    default:
      return null;
  }
}

let passed = 0;
let scored = 0;
const failures = [];
const judged = [];

for (const c of set.cases) {
  const raw = outputs[c.id];
  if (raw === undefined) {
    failures.push(`${c.id}: no output`);
    scored++;
    continue;
  }
  const results = c.checks.map((check) => ({ check, ok: runCheck(check, raw) }));
  const codeResults = results.filter((r) => r.ok !== null);
  for (const r of results.filter((r) => r.ok === null)) judged.push(`${c.id}: ${r.check.question ?? r.check.type}`);
  if (codeResults.length === 0) continue;
  scored++;
  const failed = codeResults.filter((r) => !r.ok);
  if (failed.length === 0) passed++;
  else failures.push(`${c.id} [${c.tag ?? ""}]: failed ${failed.map((r) => r.check.type + (r.check.field ? `(${r.check.field})` : "")).join(", ")}`);
}

const rate = scored ? passed / scored : 0;
const target = set.pass_target ?? 0.9;
console.log(`${set.feature} v${set.version}: ${passed}/${scored} passed (${(rate * 100).toFixed(1)}%), target ${(target * 100).toFixed(0)}%`);
for (const f of failures) console.log(`fail  ${f}`);
for (const j of judged) console.log(`judge ${j}`);
console.log(rate >= target ? "PASS" : "FAIL");
process.exit(rate >= target ? 0 : 1);
