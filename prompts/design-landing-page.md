---
id: design-landing-page
title: Landing page structure and copy
stage: design
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{brief}}, {{design_system}}, {{primary_action}}
---

## When to use

Before building the marketing page. Output goes straight into `build-lovable-initial`.

## Prompt

```
Write the structure and copy for a landing page. Follow my design system and copy voice exactly.

<brief>{{brief}}</brief>
<design_system>{{design_system}}</design_system>
<primary_action>{{primary_action}}</primary_action>

Use this section order (drop any that don't earn their place):
Hero, Problem, What it is, Who it's for, How it works, Founder story, Final CTA, Footer.

For each section give: the heading, up to 3 lines of body copy, and one line on the visual.

Rules:
- Hero headline under 10 words with one word marked for the accent gradient, like **this**.
- Subhead under 15 words, says the outcome.
- One primary button label used in the Hero and Final CTA. One secondary button at most.
- No hype words. No em dashes.
```

## Evals

- E1: Hero headline under 10 words with exactly one highlighted word.
- E2: Same primary action label in Hero and Final CTA.
- E3: No hype words (revolutionary, seamless, leverage, unlock, game-changing) and no em dashes.
- E4: Every section has a heading, body copy and a visual note.
- E5: Passes `eval-copy-review`.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
