---
id: ship-launch-post
title: Launch post
stage: ship
tool: claude
version: 1
status: draft
model: untested
updated: 2026-10-22
inputs: {{product}}, {{pitch}}, {{problem}}, {{url}}, {{founder_story}}
---

## When to use

At launch. Gives one post per channel in my voice.

## Prompt

```
Write launch posts for {{product}}.

Pitch: {{pitch}}
Problem: {{problem}}
Link: {{url}}
Why I built it: {{founder_story}}

Write:
1. X post: under 280 characters, problem first, then what it does, then the link.
2. LinkedIn post: 80 to 150 words, opens with the problem in one line, short paragraphs, ends with one clear ask.
3. Email to friends and early users: subject line under 8 words, body under 120 words.

Voice: short, plain, no hype words, no em dashes, no hashtags beyond 2.
```

## Evals

- E1: X post is under 280 characters.
- E2: Each post opens with the problem.
- E3: Passes `eval-copy-review`.
- E4: Each post has exactly one call to action.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1 | 2026-10-22 | First version |
