# AGENTS.md — orientation for agents working in this repo

codesnap generates pretty code screenshots from the terminal: one Node module
(`codesnap.mjs`) that renders Catppuccin-themed HTML in headless Chromium
(Playwright) and screenshots it. Themes: mocha (dark) / latte (light). Fonts
auto-scale to fill the target size.

## Working here

- Install: `npm install` (pulls playwright), then `npx playwright install
  chromium` once.
- Test: `npm test` → `test.mjs`.
- Manual check: `node -e "import('./codesnap.mjs').then(async m => { await
  m.snap('const x = 1;', '/tmp/out.png', { preset: 'og' }); })"` and eyeball
  the PNG (dimensions, clipping, scaling).
- The README is the product page: the presets table and Options block must
  match `codesnap.mjs` exactly (they have drifted before). Update both together.

## Distribution and "deploy"

- Distribution is copy-the-file by design (`npm install playwright`, copy
  `codesnap.mjs`). No npm package exists; do not publish one without the
  owner's decision.
- The "live site" [madebydia.com/codesnap](https://madebydia.com/codesnap) is
  GitHub's Jekyll render of this README (project Pages on this repo). GitHub
  strips custom head tags on Jekyll-rendered README pages, so og:image meta
  cannot be added — `social-preview.png` (referenced at the top of the README)
  and the repo's social card are the practical equivalents.

## Directory map

- `codesnap.mjs` — the entire tool.
- `test.mjs` — test runner entry (`npm test`).
- `social-preview.png` — README/social-card image.
- `README.md` — usage, presets, options (product page).
- `package.json` / `package-lock.json` — name, `test` script, playwright dep.

## Gotchas

- Long code at fixed presets relies on the auto-scaling floor (`minFontSize`);
  if you touch scaling, test with both short and very long inputs.
- `preset` is sugar for `targetWidth`/`targetHeight`; explicit targets override
  presets.
