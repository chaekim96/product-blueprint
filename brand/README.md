# Brand book

Who I am on everything I make: the name mark, the colors and type of my own pages, how a build is signed, and how I write. Products have their own UI themes ([design-system.md](../design-system.md)). This brand sits above them, as the mark, the signature line and the voice.

**Source of truth:** the portfolio code. Values here are copied from it on 2026-11-08. If they ever disagree, the code wins. Update this file to match it.

| What | Lives in (chaekim-portfolio) |
| --- | --- |
| Colors, type, radius, motion | `assets/css/v-stamp.css` |
| Name mark (김채운) | `scripts/stamp_shared.py` (`seal()`, `INK_DEFS`) |
| Build marks | `assets/img/brand/<slug>.svg`, checked by `scripts/check-mark-colors.py` (recipe in `scripts/mark_art.py`) |
| Share cards and touch icons | `scripts/build-brand-cards.py` |
| Why each choice was made | `/projects/personal-brand`, `/projects/build-marks`, `/projects/decisions` |

## 1. The name mark

- **김채운, brushed in black ink on a strip of hanji** (Korean mulberry paper). The glyphs are East Sea Dokdo outlines (SIL OFL), drawn as inline SVG so the mark needs no font download.
- **Only for my name.** It signs my own pages: the site header and footer. It never appears on a product.
- **Why a brush:** a seal is an official object. Brush strokes carry motion and small imperfections, so the mark shows a person behind it.
- **Open item:** the brush comes from a public font, so anyone can type the same thing. The plan is a hand-brushed 김채운, traced to SVG.

## 2. Signing a build

Products carry their own mark ([marks.md](marks.md)). The only sign that a product is mine is a small **seal-red square** (`#c63d2f`) beside the words **"A Chae Kim build"**, as on every share card. In README footers it's lowercase, "a Chae Kim build" ([README pattern](readme.md)). Never the brush name.

## 3. My pages: the Stamp look

Quiet and gallery-like, with the work shown as real artifacts. One signature element, the name mark. Everything else steps back.

**Light**

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#eef7fe` | Page wash, under a sky gradient from `#74bff0` at the top |
| `--paper` | `#f4faff` | Cards |
| `--ink` | `#0d1b2e` | Text |
| `--ink-2` | `#44566e` | Secondary text |
| `--accent` | `#0b63b8` | Links, the active tab, focus rings (`--accent-ink` `#064e8c` for text) |
| `--live` | `#30d158` | Means one thing: this is live |
| `--seal` | `#c63d2f` | The build signature square |

**Dark:** `--paper` `#0b0b0c`, `--ink` `#f5f5f7`, `--ink-2` `#a1a1a6`, `--accent` `#6bbcff`.

**Contrast, as checked in the stylesheet:** accent text `#064e8c` is 8.5:1 on white. White on the `#0b63b8` tab is 6.0:1. In dark mode, `#6bbcff` is 9.6:1 on `#0b0b0c`.

**Type:** Poppins at 400, 500 and 600 for everything. JetBrains Mono for URLs and code on share cards. The brush face is for the name only.

**Shape and motion:** cards are rounded at 24px. Controls are liquid glass. Motion uses `cubic-bezier(0.32, 0.72, 0, 1)`.

## 4. Voice

The same rules for pages, READMEs, pull requests and launch posts.

- Short, plain sentences. Lead with what the reader gets.
- Commas, periods and parentheses. No em dashes.
- No hype words: revolutionary, seamless, leverage, unlock, game-changing, cutting-edge, empower.
- **Honest about status.** Say "in progress" when it is. Say what hasn't been tested. Never round up a result.
- **Label anything that isn't real data.** Sample screenshots say they use sample data. Invented examples say they're invented.
- **Credit people and sources.** Name collaborators, and avoid other companies' logos and colors.

`prompts/eval-copy-review.md` checks copy against these rules.

## 5. How this brand got here

The brand changed in steps, and the case pages record each one as it was then.

| When | Change | Recorded in |
| --- | --- | --- |
| Oct 9 to 12, 2026 | Five directions, two built finalists. Picked "Ink and seal" identity with Desktop Craft structure. Ink `#111110` on off-white, no accent. | `/projects/personal-brand` |
| Oct 12, 2026 | The Stamp design became the whole site. | `/projects/personal-brand` |
| Oct 25, 2026 | Build marks: color seal, Electric palette with the lit spark, seal-red signature. | `/projects/build-marks` |
| Nov 2026 | Stamp moved to a sky-blue wash with navy ink, a blue accent and liquid glass. | `v-stamp.css` header |

## Changelog

| Date | Change |
| --- | --- |
| 2026-11-08 | First version, taken from the live portfolio code |
