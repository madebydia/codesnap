# codesnap

<p align="center"><img src="social-preview.png" alt="codesnap example screenshot" width="600"></p>

<!-- social preview -->

Built by [@madebydia](https://x.com/madebydia)

Generate pretty code screenshots from your terminal. Catppuccin Mocha and Latte themes, platform-optimized presets, auto font scaling.

## Why

Every "code screenshot" tool is either a web app that wants your code on their servers, or outputs something that looks like it was made in 2003. This is a single-file Node.js module that generates beautiful code images locally.

## Install

```bash
npm install playwright
# codesnap uses playwright's chromium for rendering
```

Copy `codesnap.mjs` into your project (it's one file).

## Usage

```javascript
import { snap } from './codesnap.mjs';

const code = `// code screenshots that don't look like 2003
import { snap } from './codesnap.mjs';
await snap(code, 'output.png', {
  theme: 'mocha', preset: 'x',  // catppuccin
});`;

await snap(code, 'output.png', {
  title: 'codesnap.mjs',
  lang: 'javascript',
  theme: 'mocha',
});
```

Produces:

![example output](social-preview.png)

## Presets

| Preset    | Size      | Aspect | Use case              |
|-----------|-----------|--------|-----------------------|
| `x`       | 1200x675  | 16:9   | X/Twitter posts       |
| `x-tall`  | 1080x1080 | 1:1    | X posts (longer code) |
| `x-pair`  | 700x800   | 7:8    | X two-image posts     |
| `ig`      | 1080x1080 | 1:1    | Instagram             |
| `ig-story`| 1080x1920 | 9:16   | Instagram story       |
| `og`      | 1200x630  | 1.9:1  | Social preview / OG   |
| `auto`    | fits code | —      | Auto-size to content  |

Without a preset, codesnap auto-sizes to fit the code (square for 10+ lines, 16:9 for shorter).

## Options

```javascript
{
  title: 'file.rs',       // window title bar text
  lang: 'rust',           // syntax highlighting language
  theme: 'mocha',         // 'mocha' (dark) or 'latte' (light)
  preset: 'x',            // platform preset (see above)
  fontSize: '14px',       // base font size
  maxFontSize: 16,        // cap for auto-scaling
  showLineNumbers: true,  // line numbers (default: true)
  background: 'linear-gradient(...)' // custom background
  fontFamily: "'JetBrains Mono', monospace", // code font stack
  padding: '24px',           // inner padding around the code
  borderRadius: '12px',      // rounded corners of the window
  windowControls: true,      // mac traffic-light buttons (default: true)
  targetWidth: 1200,         // explicit output width (overrides preset)
  targetHeight: 630,         // explicit output height (overrides preset)
  minFontSize: 11,           // floor for auto-scaling
}
```

Note: `preset` is just a shortcut for `targetWidth`/`targetHeight` — passing those two directly gives the same result.

## How it works

Builds an HTML page with Catppuccin-themed syntax highlighting, renders it with Playwright's headless Chromium, and screenshots it. Font size auto-scales to fill the target dimensions. Long lines wrap at word boundaries.

## Build, test, deploy

- No build step: `codesnap.mjs` is a single dependency-free Node module; the
  only dependency is `playwright` (headless Chromium renders the image).
- First-time setup: `npm install` then `npx playwright install chromium`.
- Test: `npm test` (runs `test.mjs`, 12 headless render checks).
- Manual check: `npm run check` (renders a sample snippet to `/tmp/codesnap-check.png`; eyeball the PNG).
- Distribution is manual by design — copy `codesnap.mjs` into your project.
  There is no npm package (do not publish one without the owner's call; a
  playwright dependency makes npx installs heavy).
- There is no site to deploy. The live page at
  [madebydia.com/codesnap](https://madebydia.com/codesnap) is just GitHub's
  Jekyll render of this README (project Pages on this repo). GitHub strips
  custom `<head>` content on Jekyll-rendered README pages, so `og:image` meta
  tags cannot be injected there — `social-preview.png` in-repo plus the repo's
  GitHub social card is the practical route.
- The favicon (`favicon.ico` at repo root + `_includes/head-custom.html`, which
  uncomments the favicon link) is force-added past the `*.html` gitignore rule
  on purpose — that rule targets generated output, not this hand-written
  config. Don't re-ignore it. Verified: `/codesnap/favicon.ico` returns 200.
- `social-preview.png` must stay 1200x630 (the `og` preset size); it doubles as
  the README hero image and the repo's social card.

## Gotchas

- Keep the presets table in sync with the presets object in `codesnap.mjs` —
  they have drifted before. Options are also documented here; update both
  together.
- Playwright browsers are not installed by `npm install` alone; CI/local runs
  need `npx playwright install chromium` once.

## License

MIT
