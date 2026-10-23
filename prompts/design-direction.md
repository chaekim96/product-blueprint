---
id: design-direction
title: Design direction
stage: design
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{brief}}, {{design_system}}
---

## When to use

Start of the Design stage. Picks a theme and adapts it, so every later design and build prompt uses the same tokens.

## Prompt

```
Pick a design direction for this product using my design system. Don't invent a new style. Adapt mine.

<brief>{{brief}}</brief>
<design_system>{{design_system}}</design_system>

1. Recommend Signal or Paper (or a new theme built on the same token names) and say why in 2 sentences, based on who the user is.
2. Give the full token table for this product. Change only the accent if you can. If you change neutrals, say why.
3. Check contrast for body text, secondary text and the accent on its background. List each ratio.
4. Name 2 signature details from the theme to use, and 1 to leave out for this product.
5. Write the CSS variables block, ready to paste into index.css.
```

## Evals

- E1: Picks an existing theme or reuses the same token names.
- E2: Every text and accent pair meets WCAG AA (4.5:1 body, 3:1 large), with ratios listed.
- E3: CSS block uses only token names from the design system.
- E4: Only one accent color.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
