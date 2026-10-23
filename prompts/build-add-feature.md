---
id: build-add-feature
title: Add one feature
stage: build
tool: any
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{feature}}, {{user_story}}, {{files}}, {{not_doing}}
---

## When to use

Every follow-up prompt in Lovable, AI Studio or Claude Code that adds something. One feature per prompt.

## Prompt

```
Add one feature. Change as little as possible.

Feature: {{feature}}
Why: {{user_story}}
Likely files: {{files}}

Requirements:
- Use the existing design tokens and components. Don't add new colors, fonts or libraries.
- Include empty, loading and error states.
- Keep it working at 375px wide.

Don't:
- Refactor or restyle anything unrelated.
- Add features beyond this one.
{{not_doing}}

When done, list every file you changed and why.
```

## Evals

- E1: Only files related to the feature changed (check the diff).
- E2: No new dependencies, colors or fonts.
- E3: Empty, loading and error states exist.
- E4: The rest of the core flow still works.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
