---
name: gate
description: Run a build-loop stage gate (G1 Problem, G2 Brief, G3 Design, G4 Build, G5 Quality, G6 Launch) against the PRD and the code, and record the result in the PRD. Use when the user says "run the gate", "can we move on", "check G4", or finishes a stage.
argument-hint: "[G1-G6, or blank for the next open gate]"
---

# /blueprint:gate

Score one gate honestly and write the result into `docs/product-brief.md`.

Read first: `${CLAUDE_PLUGIN_ROOT}/README.md` (the build loop) and the gate tables in `docs/product-brief.md` (or `${CLAUDE_PLUGIN_ROOT}/prd-template.md` if the brief is missing, then suggest `/blueprint:brief`).

## Steps

1. Pick the gate: `$ARGUMENTS` if given, otherwise the first gate with empty "Pass?" cells.
2. Check every row with evidence, not by asking the user to confirm:
   - **G1, G2:** read the brief. Count the evidence items, the "not doing" items, the core flow steps. Check the hypothesis has a date.
   - **G3:** score D1 to D8 from `${CLAUDE_PLUGIN_ROOT}/design-system.md#design-rubric-gate-g3`. Run the brand checks: the product uses its own theme, the brush name mark isn't in the product, and the mark passes (`/blueprint:mark`).
   - **G4:** run the app's build and tests. Search the client bundle and source for API keys (`grep -r "API_KEY\|apiKey\|sk-\|AIza" src dist`). Check empty, loading and error states exist in the code. Check data survives reload (look at storage code). If you can run the app, check 375px and 1440px with Playwright.
   - **G5:** run the golden sets with `node ${CLAUDE_PLUGIN_ROOT}/scripts/score-golden-set.mjs <set> <outputs>`. A set that hasn't been run against the live model is a FAIL with "not run", never a pass.
   - **G6:** run `/blueprint:launch-check`.
3. Write PASS, FAIL or "not checked (why)" in each cell, with a short note. Never round up.
4. For each FAIL, add a line under the gate: what to fix and which prompt or playbook helps (`build-fix-bug`, `${CLAUDE_PLUGIN_ROOT}/playbooks/launch-fix.md`).
5. Add a changelog row.

## Report

One line per row (pass or fail and why), then the verdict: "G4 passes, move to Evaluate" or "G4 fails on 2 of 6, fix these first".
