---
name: brief
description: Start or update a build's PRD (docs/product-brief.md) from the blueprint's PRD template. Use when starting a new product, when the user says "write the brief", "start the PRD", "fill in the brief", or when a build has no docs/product-brief.md.
argument-hint: "[product name or idea]"
---

# /blueprint:brief

Write or update this build's PRD from the blueprint.

Blueprint files (read them, don't work from memory):
- Template: `${CLAUDE_PLUGIN_ROOT}/prd-template.md`
- Worked example: Timely's `docs/product-brief.md` in the Google-AI-Studio repo, if it's available
- Prompts: `${CLAUDE_PLUGIN_ROOT}/prompts/discover-problem-framing.md`, `define-product-brief.md`, `define-success-metrics.md`

## Steps

1. Look for `docs/product-brief.md` in the current repo.
   - **Missing:** copy the template there. Replace the template's relative links (`design-system.md`, `brand/...`, `playbooks/...`, `lessons.md`) with links to `https://github.com/chaekim96/product-blueprint/blob/main/<path>`, since those files don't live in the product repo.
   - **Present:** update it in place. Never delete what's there. Add missing sections from the current template.
2. Fill in what the repo already shows: name, builder (Lovable, AI Studio, Claude Code), stack, where AI is called from, live URL, the README's pitch. Fill in Discover and Define from what the user said in `$ARGUMENTS` or this conversation.
3. Ask the user only for what you can't find: the problem in one sentence, who has it, evidence, the one primary metric, and the "not doing" list. Ask in one message.
4. Leave a section blank rather than inventing it. Write "unknown" or "not yet" where that's the truth.
5. Set the header table's **Mark accent** from `${CLAUDE_PLUGIN_ROOT}/brand/marks.md` if the build has a mark, and **Portfolio page** if a case page exists.
6. Add a changelog row with today's date.

## Done when

The brief exists, every filled field is backed by the repo or the user's words, and you've told the user which gates are next (`/blueprint:gate`).

Voice for everything you write: `${CLAUDE_PLUGIN_ROOT}/brand/README.md` section 4. No em dashes.
