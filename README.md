# Desca Learning Resources

A modern, editorial-style learning directory for discovering and saving high-quality resources. Its interface shares DMath Learning’s active typography and official palette, with a compact subject index, editorial catalogue and responsive filters. This website replaces the previous Desca OS dashboard without deleting existing browser records or Git history.

**[Open the website](https://descaar.github.io/desca-os/)**

## Learning disciplines

- **Mathematics:** foundational concepts, postgraduate study, proof-oriented material, and specialist research
- **English Language:** general proficiency, academic English, IELTS/TOEFL preparation, and practical exercises
- **Digital SAT:** official preparation material, full-length practice, and complementary learning websites
- **Psychometric Tests:** numerical, verbal, logical, abstract, and aptitude assessments
- **Research & AI:** scholarly discovery, mathematical literature, citation resources, and AI-supported research tools

The original Mathematics, SAT and Psychometric site catalogues remain in `math-hub.js`, `sat-hub.js`, and `psikotes-hub.js`. The 37 English websites from the previous application are preserved separately in `english-resources.js`. The `learning-library.js` catalogue consolidates and de-duplicates these collections.

- **Music:** chord-based instrumental practice for guitar, piano and other instruments.

## Features

Navigate directly by discipline; discover a daily curated resource; search by topic, academic stage and access conditions; inspect full resource overviews; choose Advanced Study, view recently visited sources, save favourites, and add your own website in three fields. DMath Learning remains the dedicated companion competition archive. All navigation remains on a single page, with a responsive layout and light/dark appearance.

No task lists, productivity dashboard, schedule, finance tracker, work log, prayer tracker, Pomodoro timer, goal tracker, reminders, notification requests, or calendar integrations appear in the new application.

## Local data and compatibility

The original application data is stored in `localStorage["desca-os-state-v1"]`. **The new website never writes to or deletes this key.** On first visit it imports the existing resource-related favourites, recently opened resources, and personal links into the independent `desca-learning-resources-v1` key. It also reads any previous English website customisations when available.

After migration, new learning preferences and added resources are saved only to the new key. Both remain local to the current browser and device. If privacy settings, a browser reset, or a new device clears browser storage, locally saved learning preferences may not transfer automatically.

Old application files remain in the Git repository for recovery and historical reference, but the production bundle no longer executes `app.js` or the older productivity interface.

## Run locally

```bash
python3 -m http.server 3000
```

Open `http://localhost:3000/`. This frontend uses static HTML, CSS and JavaScript.

## Checks

```bash
node --check resources-app.js
node --check learning-library.js
node tests/resources-smoke.cjs
```

The GitHub Actions validation checks syntax and the source catalogue. Playwright's Chromium workflow builds the production bundle and tests resource discovery, saved links, favourites, persistence, dark mode and mobile layout.

The production bundle is created with:

```bash
npm install --no-save --package-lock=false esbuild@0.25.12
node scripts/build-static.mjs
```

GitHub Pages automatically publishes the static `dist/` directory when `main` is updated.

## Principal files

| File | Responsibility |
| --- | --- |
| `index.html` | Landing page, resource explorer, and add-resource dialog |
| `resources.css` | Responsive light/dark design system |
| `resources-app.js` | Search, filters, favourites, recent history, storage, theme and form interactions |
| `learning-library.js` | Cross-discipline catalogue, URL validation, favourite/filter helpers |
| `english-resources.js` | Preserved English learning directory |
| `math-hub.js`, `sat-hub.js`, `psikotes-hub.js` | Existing source directories |
| `sw.js` | Same-origin offline asset caching, without reminders |
| `scripts/build-static.mjs` | Minified production bundle |

This is a learning-resource directory, not a substitute for validating the accuracy, accessibility, or current pricing of external websites.
