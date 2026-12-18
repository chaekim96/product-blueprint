---
name: lesson
description: Record a lesson from a build in the blueprint's lessons.md and change the gate, prompt or playbook that should enforce it. Use when something went wrong in a new way, after a launch fix, or when the user says "remember this for next time".
argument-hint: "[the lesson, in a sentence]"
---

# /blueprint:lesson

A lesson only counts once something enforces it. Read `${CLAUDE_PLUGIN_ROOT}/lessons.md` first.

1. Write the habit as one bold line, then why, from `$ARGUMENTS` and the conversation. Check it isn't already there.
2. Name the build it came from.
3. Find where the blueprint should enforce it: a gate row in `prd-template.md`, a step in a playbook, an eval rule, a prompt's evals, or a script check. Make that change. If a prompt changes, bump its `version` and add a changelog row (`npm run check:prompts` must pass).
4. If nothing can enforce it yet, write "not yet" in the table and say what would.
5. These edits are in the product-blueprint repo, not the product. Make them on a branch there and tell the user. Don't push unless asked.
6. Remind the user to add the same lesson to the portfolio's Learnings page: the `LESSONS` list in `scripts/build-learnings.py` in chaekim-portfolio (the site can't read this private repo, so the two copies are kept by hand). Write it in the site's voice, link the build in `SOURCES` if it has a case page, then run `python3 scripts/build.py`. If that repo is in the session, offer to make the change.
