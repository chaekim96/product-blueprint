---
id: eval-accessibility
title: Accessibility check
stage: eval
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{code_or_url}}, {{tokens_css}}
---

## When to use

At gate G3 and G4. Catches the basics. It doesn't replace testing with a real screen reader.

## Prompt

```
Check this screen for WCAG 2.1 AA basics.

<code_or_url>{{code_or_url}}</code_or_url>
<tokens>{{tokens_css}}</tokens>

Check and report PASS or FAIL for each:
1. Text contrast for every text and background token pair (give the ratio).
2. Every button, link and input has an accessible name.
3. Full keyboard use: tab order makes sense and focus is visible.
4. Tap targets are at least 44 by 44px.
5. Images and icons have alt text or are marked decorative.
6. Motion turns off with prefers-reduced-motion.
7. Headings go in order (one h1, no skipped levels).
8. Form errors are announced and say how to fix them.

For each FAIL, give the exact code fix.
```

## Evals

- E1: All 8 checks reported.
- E2: Contrast ratios are numbers, not guesses like "looks fine".
- E3: Every FAIL has a code fix.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
