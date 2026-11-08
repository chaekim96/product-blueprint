# Ship to portfolio

Turns a finished (or honestly in-progress) build into a portfolio case page, with its mark, share card and README row. About an hour.

**Before you start:** the PRD (`docs/product-brief.md`) is filled in through G6, or says plainly which stages aren't done.

## 1. Write the case page

1. Copy an existing page in `chaekim-portfolio/scripts/projects/` (Timely is a good model) to `<slug>.py`.
2. Fill it from the PRD, not from memory:
   - `heading` and `desc`: the outcome for the user, in one plain sentence each.
   - `tldr`: what it is, what I did, what's true now.
   - `did`: what I built and decided, one bullet each.
   - `results`: only numbers I measured. If a test hasn't run, say so.
   - `milestones`: Completed, Next, Known issues.
   - `differently`: the lesson, which also goes in [lessons.md](../lessons.md).
3. Run `eval-copy-review` on the page text. Fix every voice finding.

## 2. Screenshots

1. Use sample data, never real people's data. Say so in the alt text and the artifacts paragraph.
2. Take them from a production build (`vite build && vite preview`), not the dev server. Dev-only behavior, like React StrictMode running effects twice, can wipe seeded data.
3. If a CDN is blocked where you're working, build the CSS locally and serve it, rather than shooting an unstyled page.
4. Cover 1600 × 1000, a 960 × 600 card crop, and one phone shot.

## 3. The mark

Skip this if [rule 9](../brand/marks.md#rules) says the build doesn't get one.

1. Sketch the pictogram and try it at 16px first.
2. Pick an accent from the open space in [accents in use](../brand/marks.md#accents-in-use).
3. Write `assets/img/brand/<slug>.svg` by copying an existing mark's structure.
4. `npm run check:mark -- ../chaekim-portfolio/assets/img/brand/<slug>.svg ../chaekim-portfolio/assets/img/brand` must print PASS.
5. Look at it at 16px in a tab bar next to its neighbors.
6. Render the share card and touch icon with `scripts/build-brand-cards.py`.
7. Add the accent to the table in marks.md.

## 4. README and links

1. Add a row to the profile README (`chaekim96/chaekim96`), in the right section.
2. Check every link on the case page opens. Private repos say "The repo is private."

## 5. Build, PR, merge

1. `python scripts/build.py`, then `python scripts/build.py --check`. Commit the generated files with the source.
2. Open the PR. The description says what changed and what hasn't been tested.
3. Before merging, fetch `main`. If it moved, merge it in, **rerun `scripts/build.py`**, and commit again. Generated files (`palette.json`, the switcher markup) go stale when main moves, and CI's `--check` fails on them. On a conflict in a generated file, take either side and regenerate. Never hand-edit it.
4. Merge only when CI is green on the latest commit.

## Done when

- [ ] Case page live, copy review clean
- [ ] Sample data labeled everywhere
- [ ] Mark passes the checker and looks right at 16px
- [ ] Share card and touch icon rendered
- [ ] README row added
- [ ] Section 7 of the PRD filled in
- [ ] Lesson added to lessons.md
