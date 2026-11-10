---
name: readme
description: Write or bring a build's README up to the house pattern (branded header, one live link, pitch, screenshots, run steps, status, build signature) and check it. Use when the user says "fix the README", "make the README consistent", or a README is still builder boilerplate (Lovable, AI Studio).
argument-hint: "[path to repo, default: current]"
---

# /blueprint:readme

Make this build's README match `${CLAUDE_PLUGIN_ROOT}/brand/readme.md`. Read that file first. Tally's README is the reference.

## Steps

1. Run `node ${CLAUDE_PLUGIN_ROOT}/scripts/check-readme.mjs <repo>` and keep the output.
2. Gather facts before writing: the live URL (from the case page `chaekim-portfolio/scripts/projects/<slug>.py` if it's there, or the deploy config), the one-line outcome (the case page `heading`), how to run it (from `package.json` scripts, `requirements.txt`, the Makefile), known issues (from the PRD).
3. Rewrite in the pattern's order. Keep every true, useful section the README already has (deploy notes, architecture, design choices). Move, don't delete. Builder boilerplate ("Welcome to your Lovable project", "Run and deploy your AI Studio app") gets replaced.
4. If `brand/readme/header-light.png` or `header-dark.png` are missing, render them: `node ${CLAUDE_PLUGIN_ROOT}/scripts/render-readme-header.mjs <portfolio>/assets/img/brand/<slug>.svg <Name> "<case page heading>" <PRODUCT|TOOL|STUDY> <repo>/brand/readme` (run `npm install` in the plugin folder once for the font; it needs Playwright). Look at both images before committing. Copy `seal.svg` from another build's `brand/readme/`.
5. Screenshots: only reference files that exist. If the README has none, list the shots needed (from `playbooks/ship-to-portfolio.md` step 2) instead of linking to missing files.
6. Run the checker again. Show before and after counts.

Voice: `${CLAUDE_PLUGIN_ROOT}/brand/README.md` section 4. No em dashes. Status stays honest.
