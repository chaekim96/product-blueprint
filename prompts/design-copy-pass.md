---
id: design-copy-pass
title: Copy pass in my voice
stage: design
tool: any
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{copy}}
---

## When to use

Any time copy feels long or vague. Works in Lovable too ("Tighten page copy for clarity" was this, done by hand).

## Prompt

```
Rewrite this copy in my voice. Keep the meaning. Make it shorter.

<copy>{{copy}}</copy>

My voice:
- Short, plain sentences, mostly under 15 words.
- Lead with what the reader gets.
- Commas, periods and parentheses. No em dashes.
- No hype words: revolutionary, seamless, leverage, unlock, game-changing, cutting-edge, empower.
- Buttons say what happens next.

Return a table: original, rewrite, word count before and after. Then list anything you cut that I might want back.
```

## Evals

- E1: Total word count goes down.
- E2: No em dashes and no listed hype words in the rewrite.
- E3: Meaning is kept (no new claims or features added).
- E4: Lists what was cut.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
