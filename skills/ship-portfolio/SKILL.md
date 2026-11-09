---
name: ship-portfolio
description: Ship a finished or honestly in-progress build to the portfolio by following the ship-to-portfolio playbook (case page, screenshots, mark, share card, profile README row, build, PR, merge). Use when the user says "add this to my portfolio" or "ship it to the portfolio".
argument-hint: "[build name or repo]"
disable-model-invocation: true
---

# /blueprint:ship-portfolio

Follow `${CLAUDE_PLUGIN_ROOT}/playbooks/ship-to-portfolio.md` step by step. Read it first. The portfolio repo is `chaekim96/chaekim-portfolio`, the profile README is `chaekim96/chaekim96`.

Rules that matter most:
- Fill the case page from the build's `docs/product-brief.md`, not from memory. If there's no brief, run `/blueprint:brief` first.
- Results are only numbers that were measured. Untested things are said to be untested.
- Screenshots from a production build, with sample data, labeled as sample data.
- The mark goes through `/blueprint:mark`.
- Run `/blueprint:copy-review` on the case page text before committing.
- `python scripts/build.py` then `python scripts/build.py --check` before the PR. If `main` moved, merge it, rerun the build, commit again.
- Open the PR, but merge only when the user asks and CI is green on the latest commit.

When done, fill in section 7 of the build's PRD and add the lesson to `${CLAUDE_PLUGIN_ROOT}/lessons.md` (`/blueprint:lesson`).
