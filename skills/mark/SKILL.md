---
name: mark
description: Design or check a build mark (the 64px color seal with a pictogram) against the mark rules: tile shape, gradient recipe, ink and spark contrast, an accent no other build uses, and the 16px look. Use when a new build needs a mark or a mark changed.
argument-hint: "[path to mark.svg, or a build name to design one]"
---

# /blueprint:mark

Rules: `${CLAUDE_PLUGIN_ROOT}/brand/marks.md`. Read it first, including the accents in use.

## Check an existing mark

1. `node ${CLAUDE_PLUGIN_ROOT}/scripts/check-mark.mjs <mark.svg> <portfolio>/assets/img/brand`
2. If the mark is already in the portfolio, also run `python3 scripts/check-mark-colors.py` there. It's the source of truth.
3. Render it at 16px next to its two nearest neighbors (Playwright screenshot of a small HTML page with the SVGs at 16, 32 and 64px) and look at it. Report what reads and what doesn't.

## Design a new one

1. Check rule 9 first: builds get marks. Employers, client work and products with their own brand don't.
2. Propose 2 or 3 pictogram ideas for what the build does (no letters), each with its spark. Pick with the user.
3. Pick an accent from the open space in the accent table. The checker's nearest-neighbor distance should be 15 or more.
4. Write the SVG by copying an existing mark's structure. Stops follow the recipe: top = accent mixed 38% toward white, bottom = 10% toward black.
5. Run the checks above until they pass, then add the accent to the table in marks.md.
6. Avoid any other company's logo or colors (rule 8).
