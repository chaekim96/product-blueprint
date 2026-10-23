---
id: build-lovable-initial
title: First Lovable prompt
stage: build
tool: lovable
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{product}}, {{pitch}}, {{core_flow}}, {{not_doing}}, {{tokens_css}}, {{font}}, {{page_spec}}
---

## When to use

To start a new Lovable project. Use `plan_mode` first if the app has a backend. Save the design system in Lovable's project or workspace knowledge too, so later prompts don't drift.

## Prompt

```
Build {{product}}: {{pitch}}

Stack: Vite, React, TypeScript, Tailwind, shadcn/ui, framer-motion, lucide-react.

Design system (follow exactly):
- Put these CSS variables in src/index.css and map them in tailwind.config.ts. Use only these tokens in components. No hex codes, no default Tailwind palette colors.
{{tokens_css}}
- Font: {{font}}. Headings font-semibold, letter-spacing -0.02em, line-height 1.1.
- Container: max-w-6xl mx-auto px-6 lg:px-8. Sections py-24 md:py-32.
- Motion: fade in and rise 20px over 0.6s ease-out, stagger 0.1s, scroll reveals run once. Respect prefers-reduced-motion.
- Primary button: accent fill, semibold, soft glow, hover scale 1.02, active 0.98.

Page or app spec:
{{page_spec}}

Core flow that must work:
{{core_flow}}

Do not build:
{{not_doing}}

Mobile first. Check it at 375px wide. Don't add pages, features or sections I didn't ask for.
```

## Evals

- E1: `grep -rE "#[0-9a-fA-F]{3,6}" src/components` finds no hex colors outside the UI kit.
- E2: Core flow works end to end in the preview.
- E3: No pages or sections beyond the spec.
- E4: No horizontal scroll at 375px.
- E5: Passes gate G3 (design rubric) on first review, or needs at most 2 follow-up prompts.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version, based on how FaFo was set up |
