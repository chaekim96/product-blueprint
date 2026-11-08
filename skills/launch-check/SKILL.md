---
name: launch-check
description: Check a build for launch blockers (keys in the browser, user text in prompts, mixed names, missing meta and OG tags, no analytics, unrun evals) and walk each blocker through the launch-fix playbook. Use before a public launch, a deploy, or posting the build publicly.
argument-hint: "[--fix to fix blockers after reporting]"
---

# /blueprint:launch-check

Find what would hurt a public launch, prove each one, and (with `--fix`) fix it the blueprint way.

Read first: `${CLAUDE_PLUGIN_ROOT}/playbooks/launch-fix.md` and the G6 table in `docs/product-brief.md`.

## Checks

Run each one and keep the command output as evidence.

| # | Blocker | How to check |
| --- | --- | --- |
| L1 | API key or secret reachable in the browser | Build the app, then search the built JS and the client source for key names and key shapes (`AIza`, `sk-`, `process.env.*KEY`, `import.meta.env.VITE_*KEY`). Any model call from client code counts. |
| L2 | User text goes straight into a prompt | Find every model call. User text must be in tags, marked as data, with the rules in the system instruction, and the output validated (types, ranges) before it's stored. |
| L3 | Mixed names | Compare `<title>`, meta description, OG tags, canonical URL, `package.json` name, README header, manifest. One name. |
| L4 | No OG image or description | Look for `og:image`, `og:description`, `twitter:card`. |
| L5 | Primary metric isn't tracked | Find the analytics call for the PRD's primary metric. |
| L6 | AI features not evaluated | Each AI feature in the PRD has a golden set with a recorded result on the deployed model. |
| L7 | Dev-only bugs hiding prod ones | Run a production build (`build` then `preview`), not only the dev server. |

## Output

A table of L1 to L7 with PASS, FAIL or "can't check here (why)", then the blockers in order of harm.

With `--fix`, take each blocker through the playbook: write the check, reproduce it, fix the smallest thing, run the same check again, add a test, and record before and after in the PRD's decision log. Don't fix anything without the before output first.
