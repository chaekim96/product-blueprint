# README pattern

Every build's README follows the same shape, so a visitor knows where to look on any of them. Tally's README is the reference.

## The shape

1. **Header.** The branded header image in light and dark, linked to the live app if there is one:

   ```html
   <a href="https://LIVE-URL">
   <picture>
     <source media="(prefers-color-scheme: dark)" srcset="brand/readme/header-dark.png">
     <img src="brand/readme/header-light.png" alt="NAME: WHAT IT DOES FOR YOU.">
   </picture>
   </a>
   ```

   Render the images with `npm run render:header -- <mark.svg> <Name> "<Outcome.>" PRODUCT <repo>/brand/readme` (label is PRODUCT, TOOL or STUDY). Copy `seal.svg` from any build that has one. The alt text is the build's name and its one-line outcome, the same words as the case page.

2. **Try it.** `**[Try it live →](https://LIVE-URL)**` on its own line. One live link only: no second "Live:" line. Builds without a web app (a Claude Code add-on, a CLI, a notebook) put **Install** or **Run it** here instead.
3. **Pitch.** One short paragraph: what the user gets, then how. Plain words.
4. **Screenshots.** A `## Screenshots` section. Every image exists in the repo, has alt text that says what's on screen, and says "sample data" when the data isn't real.
5. **What it does / How it works.** The core flow in a few bullets or steps. A GIF or a numbered walkthrough if the flow has more than one screen.
6. **Run it.** Exact commands, copy-pasteable, in order. Say which keys or accounts are needed.
7. **Status.** `## Known issues` or `## Roadmap` (or both). Honest: what's not done, what hasn't been tested.
8. **Footer.** The build signature, exactly. In READMEs it's lowercase, "a Chae Kim build", as a small sign-off. Share cards keep the capital A.

   ```html
   ---

   <p align="center"><a href="https://chaekim.vercel.app"><img src="brand/readme/seal.svg" width="10" height="10" alt=""> <sub>a Chae Kim build</sub></a></p>
   ```

## Rules

- Same name everywhere: README header alt, `package.json` name (or its slug form), the page `<title>`, and the portfolio case page.
- The live URL matches the one on the case page.
- Voice rules from the [brand book](README.md#4-voice): no em dashes, no hype words.
- A build that's a class assignment keeps the structure the assignment asks for, but still gets the header and footer.
- Docs that go deeper live in `docs/`: `docs/product-brief.md` (the PRD), and optionally `DECISIONS.md` and `docs/ROADMAP.md`.

## Checking it

```
npm run check:readme -- ../tally ../typerace ...
```

`scripts/check-readme.mjs` checks the header, the single live link, the screenshots section and its files, the footer, em dashes and hype words, and whether a PRD exists. Name matching and the case page still need eyes, or the `/blueprint:audit` skill.
