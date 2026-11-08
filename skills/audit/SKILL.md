---
name: audit
description: Audit every build for consistency (README pattern, voice, screenshots, demos and walkthroughs, PRDs, names, live URLs, and whether the portfolio case page matches the repo). Use when the user asks to check that all products are consistent, before a job application push, or after a brand change.
argument-hint: "[repo dirs, default: every build with a portfolio case page]"
---

# /blueprint:audit

Check all builds against one rubric and produce a fix list.

Read first: `${CLAUDE_PLUGIN_ROOT}/brand/readme.md`, `${CLAUDE_PLUGIN_ROOT}/brand/README.md` (voice), `${CLAUDE_PLUGIN_ROOT}/prd-template.md`.

## Steps

1. **Find the builds.** Every case page in `chaekim-portfolio/scripts/projects/*.py` that links a `github.com/chaekim96/<repo>`, plus any repo in `$ARGUMENTS`. Clone what's missing, one at a time.
2. **Mechanical checks:** `node ${CLAUDE_PLUGIN_ROOT}/scripts/check-readme.mjs <dirs...>`. Keep the table.
3. **Checks that need reading,** per repo:

   | # | Check |
   | --- | --- |
   | A1 | One name: README header alt, `package.json` name, `<title>`, manifest, case page title |
   | A2 | The README's live URL is the case page's live URL, and it responds (`curl -sS -o /dev/null -w "%{http_code}"`; say if the sandbox blocks it) |
   | A3 | Screenshots show what the case page says, and sample data is labeled |
   | A4 | A demo GIF or a step-by-step walkthrough of the core flow exists |
   | A5 | `docs/product-brief.md` exists and its status matches the README and case page |
   | A6 | The case page's numbers, stack, version and status match the README and code |
   | A7 | The profile README (`chaekim96/chaekim96`) has a row for it, with the same name and link |

   With many repos, split them across a few subagents with this rubric, read-only, and merge their reports.
4. **Report:** one table (repos down, checks across, pass or fail), then the fixes grouped by kind (the same fix across many repos is one line with the repo list), then per-repo fixes. Lead with what affects the most repos.
5. Don't change any repo during the audit. Offer to fix with `/blueprint:readme` and `/blueprint:brief`, one PR per repo.
