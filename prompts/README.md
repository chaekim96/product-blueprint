# Prompt database

Tested prompts for every stage of the [build loop](../README.md). One file per prompt.

## How a prompt file works

Each file has frontmatter, then four sections:

```
---
id: stage-short-name        (matches the file name)
title: Plain name
stage: discover | define | design | build | eval | ship
tool: claude | lovable | ai-studio | any
version: 1
status: draft | tested | retired
model: the model you last tested it on
updated: YYYY-MM-DD
inputs: comma-separated {{placeholders}} used in the prompt
---

## When to use
## Prompt
## Evals          (E1, E2... pass/fail checks on the output)
## Changelog
```

Fill `{{placeholders}}` before sending. `{{design_system}}` means paste the shared foundations, the copy voice and your theme section from [design-system.md](../design-system.md).

## Rules

1. **Bump the version on any wording change** and add a changelog line. Old results only apply to the version they ran on.
2. **Mark a prompt `tested`** only after it passed its evals on 3 real uses. Note the model.
3. **Retire, don't delete.** Set `status: retired` and say what replaced it.
4. **Add the evals first.** `node scripts/check-prompts.mjs` fails if a prompt has no evals.

## Index

| Stage | ID | What it does | Tool |
| --- | --- | --- | --- |
| Discover | [discover-problem-framing](discover-problem-framing.md) | Turn a rough idea into a sharp problem statement | claude |
| Discover | [discover-competitor-scan](discover-competitor-scan.md) | Map alternatives and find the gap | claude |
| Discover | [discover-interview-guide](discover-interview-guide.md) | Write a 15-minute user interview script | claude |
| Define | [define-product-brief](define-product-brief.md) | Draft the one-page brief and "not doing" list | claude |
| Define | [define-success-metrics](define-success-metrics.md) | Pick one primary metric and a hypothesis | claude |
| Design | [design-direction](design-direction.md) | Choose a theme and adapt it to the product | claude |
| Design | [design-landing-page](design-landing-page.md) | Landing page structure and copy | claude |
| Design | [design-app-screen](design-app-screen.md) | Spec one app screen with all its states | claude |
| Design | [design-copy-pass](design-copy-pass.md) | Rewrite copy in my voice | any |
| Build | [build-lovable-initial](build-lovable-initial.md) | First prompt for a new Lovable project | lovable |
| Build | [build-ai-studio-initial](build-ai-studio-initial.md) | First prompt for a new AI Studio app | ai-studio |
| Build | [build-add-feature](build-add-feature.md) | Add one feature without scope creep | any |
| Build | [build-llm-feature](build-llm-feature.md) | System prompt for an in-app AI feature | any |
| Build | [build-fix-bug](build-fix-bug.md) | Fix a bug without collateral changes | any |
| Eval | [eval-golden-set-builder](eval-golden-set-builder.md) | Draft a golden set for an AI feature | claude |
| Eval | [eval-llm-judge](eval-llm-judge.md) | Grade AI output against a rubric | claude |
| Eval | [eval-design-critique](eval-design-critique.md) | Score a screen against the design rubric | claude |
| Eval | [eval-accessibility](eval-accessibility.md) | Check a screen for accessibility basics | claude |
| Eval | [eval-copy-review](eval-copy-review.md) | Score copy against the voice rules | claude |
| Ship | [ship-launch-checklist](ship-launch-checklist.md) | Pre-launch check of a live URL | claude |
| Ship | [ship-launch-post](ship-launch-post.md) | Launch post for X, LinkedIn and email | claude |
| Ship | [ship-aeo-check](ship-aeo-check.md) | Check how AI engines describe the product | claude |
