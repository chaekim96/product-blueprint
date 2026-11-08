# Design system

My design cues, pulled from FaFo and Timely. Shared foundations apply to every product. Each product then picks one theme.

**Products vs. me.** This file is for products: each one gets its own theme and its own mark. My personal brand (the brush name mark, the Stamp look of my own pages, the build signature) lives in the [brand book](brand/README.md) and stays out of product UI.

## Shared foundations

These stay the same across products.

**Feel:** calm, confident, uncluttered. One idea per section. Lots of space. The product looks like it knows what it's doing.

**Layout**
- Content width: `max-w-6xl` for marketing pages, single column under `md`.
- Side padding: `px-6` on mobile, `lg:px-8` on desktop.
- Section spacing: `py-24 md:py-32`. Generous on purpose.
- Mobile first. Design the phone layout, then widen it. Respect safe areas (`env(safe-area-inset-bottom)`) on app screens.

**Type**
- One sans font per product, weights 300 to 700.
- Headings: `font-semibold`, tight tracking (`-0.02em`), tight leading (`1.1`).
- Hero sizes step up by breakpoint: `text-4xl sm:text-5xl md:text-6xl lg:text-7xl`.
- Body: `text-lg md:text-xl` on marketing, `text-[15px]` in apps. `leading-relaxed`.
- Small labels: `text-xs uppercase tracking-wide font-medium`, often in a pill.

**Shape**
- Radius: `0.5rem` base. Cards and list rows `rounded-xl`. Pills `rounded-full`.
- Borders are thin and low contrast. Depth comes from soft shadow or glow, never heavy outlines.

**Color rules**
- One accent color per product. Use it for the primary action, highlights and one gradient word in a headline. Nothing else.
- Text has three levels: primary, secondary, tertiary. Use tokens for all three.
- All colors live in CSS variables. No hex codes in components.

**Motion**
- Entry: fade in and rise 20px, `0.6s ease-out`. Stagger siblings by `0.1s`.
- Scroll reveals run once (`viewport={{ once: true, margin: "-100px" }}`).
- Ambient motion (pulsing dots, glow) is slow (2 to 3s loops) and low opacity (0.4 to 0.8).
- Buttons: `hover:scale-[1.02] active:scale-[0.98]`, `transition-all duration-200`.
- Respect `prefers-reduced-motion`. Turn off ambient loops and the interactive grid when it's set.

**Components**
- Primary button: accent fill, semibold, soft glow. Secondary: transparent with a thin border.
- Icon chips: 40px square, `rounded-lg`, accent at 10% fill and 20% border.
- Icons: lucide-react, 16 to 20px.
- Base kit: shadcn/ui on Tailwind.

## Copy voice

The base voice rules live in the [brand book](brand/README.md#4-voice), so there's one copy of them. These are the product-specific additions.

- Short, plain sentences. Most under 15 words.
- Lead with the outcome for the user ("See where your brand appears in AI."), not the feature.
- Headline pattern: a plain statement with one highlighted word ("Marketing infrastructure for an **AI-driven** world.").
- Use commas, periods and parentheses. Avoid em dashes.
- No hype words (revolutionary, seamless, leverage, unlock).
- Buttons say what happens: "Request Early Access", not "Submit".

## Themes

Pick one per product and write it in the product template.

### Signal (dark, technical). Used by FaFo

For B2B, data, infrastructure and developer products.

| Token | HSL | Role |
| --- | --- | --- |
| `--background` | 220 20% 6% | Page |
| `--card` | 220 18% 9% | Cards |
| `--surface-elevated` | 220 16% 11% | Raised surfaces, gradients |
| `--border` | 220 15% 16% | Lines, inputs |
| `--foreground` | 210 20% 95% | Primary text |
| `--text-secondary` | 215 15% 65% | Body copy |
| `--text-tertiary` | 215 12% 45% | Captions |
| `--primary` / `--glow` | 220 85% 55% | Accent (electric blue) |
| `--grid-line` | 220 15% 12% | Background grid |

- Font: Inter, with `font-feature-settings: 'cv02','cv03','cv04','cv11'`.
- Signature details: 60px grid background with a bottom fade mask, an interactive grid that bends near the cursor, glow on the primary button, gradient text on one keyword, node and connection diagrams.

### Paper (light, warm). Used by Timely

For personal productivity, consumer and writing tools.

| Token | Hex | Role |
| --- | --- | --- |
| `--background` | #F5F5F0 | Page (warm paper) |
| `--surface` | #FFFEFA | Cards, editor |
| `--hover` | #EBE9E4 | Row hover |
| `--border` | #E6E4DD | Lines |
| `--border-strong` | #D6D3CD | Scrollbar, dividers |
| `--foreground` | #2D2A26 | Primary text (warm ink) |
| `--text-secondary` | #78716C | Meta text |
| `--text-tertiary` | #A8A29E | Placeholders, icons |
| `--ink` | #292524 | Selected row, primary action |
| `--danger` | #EF4444 | Errors only |

- Font: Poppins.
- Signature details: the selected item inverts to dark ink, small rounded "pill" badges for numbers (`+ 1h 30m`), thin custom scrollbars, no bounce scroll, app feels native on phones.
- Here the accent is ink, not a color. Keep it that way.

### Adding a new theme

Copy a theme table, change the accent and neutrals, and keep the same token names. Check text contrast is at least 4.5:1 for body and 3:1 for large text before using it.

## Design rubric (gate G3)

Score each item pass or fail. All eight must pass.

| ID | Check |
| --- | --- |
| D1 | Uses only theme tokens. No stray hex or Tailwind palette colors. |
| D2 | Accent appears on the primary action and at most one highlight per screen. |
| D3 | One clear primary action per screen. |
| D4 | Headline is under 10 words and says the outcome. |
| D5 | Works at 375px wide with no horizontal scroll and tap targets of at least 44px. |
| D6 | Text contrast passes WCAG AA (4.5:1 body, 3:1 large). |
| D7 | Motion follows the timing above and turns off with reduced motion. |
| D8 | Copy follows the voice rules (short, plain, no hype, no em dashes). |
