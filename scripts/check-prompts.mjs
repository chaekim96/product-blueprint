#!/usr/bin/env node
// Checks the prompt database in prompts/ and the golden sets in evals/.
// Usage: node scripts/check-prompts.mjs [blueprint-dir]

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), "..");
const promptsDir = join(root, "prompts");
const evalsDir = join(root, "evals");

const STAGES = ["discover", "define", "design", "build", "eval", "ship"];
const TOOLS = ["claude", "lovable", "ai-studio", "any"];
const STATUSES = ["draft", "tested", "retired"];
const REQUIRED_KEYS = ["id", "title", "stage", "tool", "version", "status", "model", "updated", "inputs"];
const REQUIRED_SECTIONS = ["When to use", "Prompt", "Evals", "Changelog"];
const CHECK_TYPES = ["valid_json", "has_keys", "equals", "one_of", "range", "not_contains", "judge"];
const MIN_EVALS = 2;

const errors = [];
const warnings = [];

function parseFrontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return null;
  const data = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i === -1) continue;
    data[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { data, body: text.slice(match[0].length) };
}

function section(body, name) {
  const match = body.match(new RegExp(`^## ${name}\\n([\\s\\S]*?)(?=^## |$(?![\\s\\S]))`, "m"));
  return match ? match[1] : null;
}

function placeholders(text) {
  return new Set([...text.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]));
}

function checkPrompt(file) {
  const where = `prompts/${file}`;
  const parsed = parseFrontmatter(readFileSync(join(promptsDir, file), "utf8"));
  if (!parsed) return errors.push(`${where}: missing frontmatter`);
  const { data, body } = parsed;

  for (const key of REQUIRED_KEYS) if (!data[key]) errors.push(`${where}: missing "${key}"`);
  if (data.id && data.id !== basename(file, ".md")) errors.push(`${where}: id "${data.id}" doesn't match file name`);
  if (data.id && data.stage && !data.id.startsWith(`${data.stage}-`)) errors.push(`${where}: id should start with "${data.stage}-"`);
  if (data.stage && !STAGES.includes(data.stage)) errors.push(`${where}: unknown stage "${data.stage}"`);
  if (data.tool && !TOOLS.includes(data.tool)) errors.push(`${where}: unknown tool "${data.tool}"`);
  if (data.status && !STATUSES.includes(data.status)) errors.push(`${where}: unknown status "${data.status}"`);
  if (data.version && !/^\d+$/.test(data.version)) errors.push(`${where}: version must be a whole number`);
  if (data.updated && !/^\d{4}-\d{2}-\d{2}$/.test(data.updated)) errors.push(`${where}: updated must be YYYY-MM-DD`);
  if (data.status === "tested" && data.model === "untested") errors.push(`${where}: tested prompts must name the model`);

  for (const name of REQUIRED_SECTIONS) if (section(body, name) === null) errors.push(`${where}: missing "## ${name}" section`);

  const evals = section(body, "Evals") ?? "";
  const evalCount = (evals.match(/^- E\d+:/gm) ?? []).length;
  if (evalCount < MIN_EVALS) errors.push(`${where}: needs at least ${MIN_EVALS} evals (found ${evalCount})`);

  const prompt = section(body, "Prompt") ?? "";
  if (!prompt.includes("```")) errors.push(`${where}: prompt should be in a code block`);
  const used = placeholders(prompt);
  const declared = placeholders(data.inputs ?? "");
  for (const p of used) if (!declared.has(p)) errors.push(`${where}: {{${p}}} is used but not listed in inputs`);
  for (const p of declared) if (!used.has(p)) warnings.push(`${where}: {{${p}}} is listed in inputs but not used`);

  const changelog = section(body, "Changelog") ?? "";
  if (data.version && !new RegExp(`^\\| ${data.version} \\|`, "m").test(changelog)) {
    errors.push(`${where}: no changelog row for version ${data.version}`);
  }
  return data;
}

function checkGoldenSet(file) {
  const where = `evals/${file}`;
  let set;
  try {
    set = JSON.parse(readFileSync(join(evalsDir, file), "utf8"));
  } catch (e) {
    return errors.push(`${where}: invalid JSON (${e.message})`);
  }
  for (const key of ["feature", "prompt_id", "version", "pass_target", "cases"]) {
    if (set[key] === undefined) errors.push(`${where}: missing "${key}"`);
  }
  if (!Array.isArray(set.cases) || set.cases.length === 0) return errors.push(`${where}: needs at least one case`);
  const ids = new Set();
  for (const c of set.cases) {
    if (!c.id) errors.push(`${where}: a case is missing "id"`);
    if (ids.has(c.id)) errors.push(`${where}: duplicate case id "${c.id}"`);
    ids.add(c.id);
    if (!Array.isArray(c.checks) || c.checks.length === 0) errors.push(`${where}: case "${c.id}" has no checks`);
    for (const check of c.checks ?? []) {
      if (!CHECK_TYPES.includes(check.type)) errors.push(`${where}: case "${c.id}" has unknown check "${check.type}"`);
    }
  }
  const tags = set.cases.map((c) => c.tag ?? "");
  for (const edge of ["edge:empty", "edge:injection"]) {
    if (!tags.includes(edge)) warnings.push(`${where}: no "${edge}" case`);
  }
}

if (!existsSync(promptsDir)) {
  console.error(`No prompts folder at ${promptsDir}`);
  process.exit(1);
}

const files = readdirSync(promptsDir).filter((f) => f.endsWith(".md") && f !== "README.md").sort();
const prompts = files.map(checkPrompt).filter(Boolean);

const index = existsSync(join(promptsDir, "README.md")) ? readFileSync(join(promptsDir, "README.md"), "utf8") : "";
for (const p of prompts) {
  if (p.id && !index.includes(`[${p.id}](${p.id}.md)`)) errors.push(`prompts/README.md: index is missing ${p.id}`);
}

if (existsSync(evalsDir)) {
  for (const f of readdirSync(evalsDir).filter((f) => f.endsWith(".json"))) checkGoldenSet(f);
}

const byStage = Object.fromEntries(STAGES.map((s) => [s, prompts.filter((p) => p.stage === s).length]));
console.log(`Checked ${prompts.length} prompts: ${STAGES.map((s) => `${s} ${byStage[s]}`).join(", ")}`);
for (const w of warnings) console.log(`warn  ${w}`);
for (const e of errors) console.log(`error ${e}`);
if (errors.length) {
  console.log(`\n${errors.length} error(s)`);
  process.exit(1);
}
console.log("All prompts pass.");
