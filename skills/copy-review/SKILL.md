---
name: copy-review
description: Score copy (a page, README, PR description, launch post, case page) against the voice rules and list fixes. Use when the user asks to check copy, review a post, or before publishing anything written.
argument-hint: "[file path or pasted text]"
---

# /blueprint:copy-review

Run the `eval-copy-review` prompt from `${CLAUDE_PLUGIN_ROOT}/prompts/eval-copy-review.md` on the text in `$ARGUMENTS` (a file, or the text itself).

1. Read the prompt file and the voice rules in `${CLAUDE_PLUGIN_ROOT}/brand/README.md` section 4.
2. Score each rule PASS or FAIL with the line that breaks it, exactly as the prompt says. Count em dashes and hype words mechanically (grep), don't estimate.
3. Add the brand checks the prompt doesn't cover: sample data is labeled, collaborators and sources are credited, no other company's logo or colors, status is honest.
4. List the fixes as before and after pairs. Don't rewrite the whole text unless the user asks. For a rewrite, use `${CLAUDE_PLUGIN_ROOT}/prompts/design-copy-pass.md`.
