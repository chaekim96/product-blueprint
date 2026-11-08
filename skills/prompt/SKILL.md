---
name: prompt
description: Find and run a tested prompt from the blueprint's prompt database (discover, define, design, build, eval, ship), filling its inputs and checking the output against its evals. Use when the user names a prompt id or asks which prompt to use for a stage.
argument-hint: "[prompt id, or a stage or task]"
---

# /blueprint:prompt

The database is `${CLAUDE_PLUGIN_ROOT}/prompts/`. The index is `${CLAUDE_PLUGIN_ROOT}/prompts/README.md`.

1. If `$ARGUMENTS` is a prompt id, open `${CLAUDE_PLUGIN_ROOT}/prompts/<id>.md`. Otherwise read the index and pick the best match for the task, saying why.
2. Fill each `{{input}}` from the repo or conversation. Ask the user only for inputs you can't find.
3. If the prompt's `tool` is `claude`, run it yourself. If it's `lovable` or `ai-studio`, give the user the filled prompt to paste, in one code block.
4. Check the output against the prompt's `## Evals` (E1, E2...) and report each as pass or fail.
5. If an eval fails twice in the same way, say so and suggest a new version of the prompt (with a changelog row), not a silent tweak.
