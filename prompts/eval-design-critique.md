---
id: eval-design-critique
title: Design critique against the rubric
stage: eval
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{screenshots}}, {{design_system}}, {{screen_purpose}}
---

## When to use

At gate G3 and after any big visual change. Attach mobile and desktop screenshots.

## Prompt

```
Review these screens against my design rubric. Be direct.

<screen_purpose>{{screen_purpose}}</screen_purpose>
<design_system>{{design_system}}</design_system>
Screenshots: {{screenshots}}

Score D1 to D8 from the design rubric as PASS or FAIL, with one line of evidence each.
Then list the 3 changes that would improve the screen most, in order, each with the exact fix (token, size, copy).
Don't suggest changes that break the design system.
```

## Evals

- E1: All 8 rubric items are scored with evidence.
- E2: Top 3 fixes are specific (a token, size or wording), not "improve hierarchy".
- E3: No suggestion conflicts with the design system.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
