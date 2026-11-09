# Build marks

Every build gets one mark: a color seal with a small drawing of what the build does. The marks are a family, so a new one follows these rules exactly. Why each rule exists is on the portfolio's `/projects/build-marks` page.

## Rules

1. **Tile:** `viewBox="0 0 64 64"`, a `64 × 64` square with `rx="14"`.
2. **Color:** one accent per build that no other build uses, from the Electric palette (full-saturation, like phone system colors). The tile is a vertical gradient with three stops: the accent mixed 38% toward white on top, the accent in the middle, and the accent mixed 10% toward black at the bottom. That's the "lit" part.
3. **Drawing:** a pictogram of what the build does. Tally is four strokes and a slash. Token-Fuel is a fuel gauge at 67%. Never letters: they don't survive 16px, and 16px is where most people meet a mark.
4. **Ink or paper:** draw in ink `#111110`, or build a light shape (a page, a tag) in paper `#f8f8f6`. An ink drawing keeps at least **3:1** against the tile.
5. **The spark:** the one detail that carries the idea can turn white `#ffffff`. The spark keeps at least **1.8:1** against the tile. If the tile is too pale, deepen it until it does. A paper shape has no hard number, but under 1.8:1 it gets thin at 16px.
6. **Multicolor builds** (Palette Generator, Anatomy of a Website, Arcade) keep a dark tile and color their parts from the palette.
7. **Judge at 16px in a tab bar,** next to the neighbors, not at the size of the drawing sheet.
8. **Other companies' brands:** a build named after another company avoids its logo and colors.
9. **Who gets a mark:** builds do. Employers, client work, and products with their own brand don't.

## Checking a mark

Two checkers, with the same rules:

- **Shipped marks:** the portfolio's `python3 scripts/check-mark-colors.py` checks every mark in `assets/img/brand/` (lit, dark and animated). It's the source of truth.
- **A new mark, before it lands:** `npm run check:mark -- path/to/new-mark.svg ../chaekim-portfolio/assets/img/brand` checks the same rules on one file, and also how close its accent is to the other builds'.

| Check | Fails when | Warns when |
| --- | --- | --- |
| Tile shape | Not 64 × 64 with a 14 corner | |
| Gradient | A stop is more than 2 per channel off the recipe in rule 2 | |
| Ink drawing | Below 3:1 on the middle stop | |
| White spark | Below 1.8:1 on the middle stop | |
| Paper shape | | Below 1.8:1: check it at 16px |
| Accent | The same color as another build (difference under 3) | Close to another build (difference under 15): compare at 16px |

Rules 3, 6, 7, 8 and 9 need eyes. Put the new mark next to its neighbors at 16px before committing it.

**What the checkers found in the current marks (2026-11-08):** all 45 shipped files pass the portfolio checker. Notes:
- **Timely, Review Labeler and Product Blueprint** have gradients drawn before the recipe was fixed (off by 14, 8 and 4). The portfolio checker lists them as known gaps. Regenerating their stops from the recipe would close them.
- **Parallel Prospect Brief:** its paper page on amber `#f7b200` is 1.74:1. Not a failure (it's a paper shape, not the spark), but thin at 16px.
- **AI Visibility Checker and task-progress** are the closest pair (violet `#7c5cff` and indigo `#3d5afe`). They pass, but compare them side by side at 16px.

## Accents in use

Pick a new accent that isn't close to any of these. The checker tells you the nearest one.

| Build | Accent | Build | Accent |
| --- | --- | --- | --- |
| AI Visibility Checker | `#7c5cff` | Product Blueprint | `#ac8e68` |
| Code Improver | `#99cd0b` | Review Labeler | `#b03a64` |
| Custom LLM | `#d62fd0` | SmartModel | `#32ade6` |
| Networking Tracker | `#00c7be` | Spotify Review Triage | `#ff6a00` |
| Pac-Man DQN | `#b5ad00` | Tally | `#ff3b30` |
| Parallel Prospect Brief | `#f7b200` | task-progress | `#3d5afe` |
| Personal Wiki | `#bf5af2` | Timely | `#6f9a77` |
| Token-Fuel | `#30d158` | TypeRace | `#0a84ff` |
| VoicePrompter | `#ff2d92` | Arcade, Palette, Anatomy | dark tiles |

## Adding a mark to a new build

1. Sketch what the build does as one pictogram. Test the idea at 16px first.
2. Pick an accent from the open space in the table above.
3. Write `assets/img/brand/<slug>.svg` in the portfolio, copying an existing mark's structure.
4. Run `npm run check:mark` and fix anything that fails. After it lands, run the portfolio's `check-mark-colors.py`.
5. Render the share card and touch icon with `build-brand-cards.py`.
6. Add the accent to the table above.

## Changelog

| Date | Change |
| --- | --- |
| 2026-11-08 | First version: the rules from the build-marks case study, the accent table, and the checker |
| 2026-11-08 | Matched the portfolio's `check-mark-colors.py`: paper vs. white spark, the gradient recipe. Parallel Prospect Brief is a note, not a failure |
