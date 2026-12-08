# Pang Boren · Personal Portfolio

A bilingual Chinese/English portfolio for Pang Boren, an Information Technology master's student at UNSW Sydney. The site presents his education, Python experience, selected projects, and contact links in a responsive, dark blue-violet interface.

**Live site:** https://pbr2002.github.io

## Features

- Full-page Chinese and English language toggle.
- Animated star-field, grid, light beams, and an interactive Three.js point-cloud globe with broad study-location markers for Yangling and Sydney.
- Three project cards: diffusion-based person re-identification research, the Video Review Assistant, and this interactive portfolio. Each groups factual descriptions into goals, implementation, and verification where applicable.
- Responsive layout, keyboard-accessible controls, reduced-motion support, and a copy-email interaction.
- Playwright checks for language switching, navigation, safe external links, reduced motion, a labeled static SVG WebGL fallback, email copy success/failure, JavaScript errors, and Chinese/English 360/375px layouts.
- axe accessibility scans in Chinese and English, plus deterministic size budgets for the production JavaScript, CSS, and HTML.
- Public pageview and visitor totals powered by Busuanzi, with bilingual loading and unavailable states.
- Static build with no runtime server or API keys.

## Resume summary

- Built and deployed a bilingual, responsive portfolio with an interactive Three.js globe and GSAP motion using a static esbuild pipeline.
- Added nine Playwright end-to-end checks and WCAG 2.1 A/AA axe scans for both languages; GitHub Actions blocks deployment on test failures and enforces production asset budgets.

## Tech stack

- HTML, CSS, and JavaScript
- Three.js for the interactive globe
- GSAP for motion
- esbuild for the production bundle
- Playwright and axe-core for browser and accessibility checks
- GitHub Actions and GitHub Pages for deployment

## Run locally

Requirements: Node.js 20 or later and Python 3 (for the preview server).

```sh
npm ci
npm run build
npm run dev
```

Open http://localhost:5173 in a browser. The production site is written to `dist/`. You can also open `dist/index.html` directly after building.

To run the browser checks, first install Chromium once, then run the project checks:

```sh
npx playwright install chromium
npm test
```

`npm test` rebuilds the site, checks that `main.js` stays below 150 KiB, the deferred `globe.js` below 550 KiB, `style.css` below 50 KiB, and `index.html` below 20 KiB, then runs the Playwright and axe tests. Failure details are saved in `test-results/`.

## Deploy

This repository is configured as the GitHub user site `pbr2002.github.io`. Pushes and pull requests targeting `main` run `.github/workflows/deploy.yml` to build the site, enforce the asset budgets, and run browser and accessibility checks. A push to `main` deploys the same `dist/` artifact that passed verification.

In the repository's **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions** if it is not already selected. Follow deployment progress in the **Actions** tab; the site is live when **Deploy to GitHub Pages** completes successfully.

## Source layout

```text
src/                 Page markup, styles, interactions, translations, favicon
e2e/                 Playwright browser and accessibility tests
scripts/             Production asset-size budget check
build.mjs            Builds the static dist/ output
playwright.config.cjs Browser-test configuration
.github/workflows/   Verification and GitHub Pages deployment
```

## Rendering and accessibility decisions

- The main entry keeps navigation, translation, and contact actions independent of Three.js. The globe bundle loads only when its canvas intersects the viewport, with no remote textures or API keys.
- The 3D render loop stops outside the viewport, in hidden tabs, and under reduced motion. System motion changes apply live; dragging, arrow keys, and resizing can still request a static redraw.
- If the 3D bundle fails or WebGL is unavailable/lost, a static SVG shows Yangling and Sydney with accurate bilingual labels rather than claiming drag interaction.
- Nine Playwright scenarios include real WebGL draw-call checks for motion changes, lazy loading, static fallback content, both mobile languages, and email-copy success/failure. Automated axe scans complement these checks; they do not establish complete accessibility conformance.

## Public visit statistics

The footer uses the [DuSay-hosted Busuanzi service](https://bsz.dusays.com/), based on [soxft/busuanzi](https://github.com/soxft/busuanzi), to display site-wide page views (`site_pv`) and unique visitors (`site_uv`). Totals live on the service and are shared across browsers. Only the production origin `https://pbr2002.github.io` registers visits; local/file previews do not.

Each page load sends one POST request. The service issues a signed anonymous identity in `Set-Bsz-Identity`; the site saves it as `boren-visit-identity` in its own first-party localStorage and sends it in the Authorization header on later visits. Fetch uses `credentials: omit`, so third-party cookies are neither required nor sent. The identity survives closing tabs and restarting the browser while website data is retained. Language switches and anchor navigation do not register additional visits; reloading and reopening the page increase PV while reusing the visitor identity.

The service initially derives an anonymous identity from an IP/User-Agent hash. UV therefore estimates distinct visitors, not identifiable people or recruiters. Different browser profiles, clearing website data, private browsing, shared networks, or provider limitations affect that estimate. The request sends only the site origin as the referrer, without language query parameters or anchor fragments. Provider failures display an em dash and an unavailable message rather than a false zero.

The original `busuanzi.ibruce.info` integration used a third-party session cookie and could count reopening a browser as a new visitor. The corrected service starts a separate set of totals on 2026-12-08; earlier inflated UV cannot be recovered and is not carried forward. The UI labels this as statistics since the tracking fix.

The ninth Playwright scenario simulates the production origin and counter using local assets, without changing public totals. It covers reloads, a reopened tab, restoration of first-party browser state with no cookies, a different visitor, language switching without recounting, a 375px layout, network/invalid-data failures, and local-preview exclusion.
