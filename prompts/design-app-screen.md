---
id: design-app-screen
title: App screen spec
stage: design
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{screen}}, {{core_flow}}, {{design_system}}
---

## When to use

For each key screen in the app before you prompt the builder. Missing states are the most common build bug, so this prompt forces them.

## Prompt

```
Spec this app screen so a builder can make it in one pass.

<screen>{{screen}}</screen>
<core_flow>{{core_flow}}</core_flow>
<design_system>{{design_system}}</design_system>

Return:
1. Purpose in one sentence and the single primary action.
2. Layout for mobile (375px) first, then what changes at desktop (1024px+).
3. Every element: what it is, the token it uses, and what tapping it does.
4. States: empty, loading, filled, error, and offline if relevant. Write the copy for each.
5. Motion: which elements animate and with what timing (use the design system's timings).
6. Keyboard and screen reader notes.
```

## Evals

- E1: Exactly one primary action.
- E2: Empty, loading, filled and error states are all specified with copy.
- E3: Mobile layout is described before desktop.
- E4: Every color reference is a token name.
- E5: Tap targets are at least 44px.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
