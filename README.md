# Fitness Companion

A personal, offline-first fitness dashboard — workout plan, nutrition plan, cardio, and
body-composition tracking — built as a self-contained web app that installs to the iPhone
home screen and works without a connection.

It's a **read-only companion** for daily use: glance at what to train, what to eat, and how
the numbers are trending. No accounts, no server, no tracking.

## Features

- **Home** — auto-detects the day; tap any day in the week strip to preview its workout,
  cardio, and nutrition targets. Program week counter with deload weeks (4 / 8 / 12).
- **Workout** — Mon / Tue / Thu / Sat split. Each exercise shows sets×reps, target muscle,
  intensity, rest, an execution cue, and alternatives.
- **Nutrition** — daily meal plan with options, weekly macro grid, a searchable food library,
  and daily targets.
- **Cardio** — sprint intervals + CrossFit schedule and deload guidance.
- **Profile** — interactive body-composition chart (weight / muscle / body-fat over time),
  circumference progress, FFMI, program timeline, and an "add measurement" form.
- **Dual theme** — dark "tech" (default) or light, toggle in Profile → Settings.
- **Responsive** — single column on phone, aligned multi-column dashboard on tablet/desktop.
- **Local-only data** — anything you add (measurements, week) lives in your browser's
  `localStorage`. Export / import a JSON backup from Settings.

## Tech

Vanilla HTML + CSS + JavaScript. No frameworks, no build dependencies, no network calls.
The chart is drawn with the Canvas API; icons are inline SVG.

## Project structure

| File | Purpose |
|------|---------|
| `index.html` | App shell (loads the css/js) |
| `styles.css` | All styling + the responsive grid system |
| `data.js` | All content (workouts, meals, food library, body-comp data) |
| `app.js` | Rendering + interactivity |
| `build.js` | Bundles the above into a single `fit.html` |
| `fit.html` | **Generated** single self-contained file (for phone / sharing) |

## Build

To regenerate the single-file bundle after editing any source file:

```bash
node build.js          # writes fit.html
```

## Run / Deploy

- **Locally (desktop):** open `index.html` in any browser.
- **On a phone:** the separate files won't resolve from a local file, so use the bundled
  `fit.html`, or host the folder.
- **GitHub Pages:** push this repo and enable Pages (Settings → Pages → branch `main`, `/`).
  Then open the URL in Safari → Share → **Add to Home Screen** for an installable, offline app.

## Data sources

- Workout and nutrition plans follow a personal training/nutrition program.
- Body-composition figures come from periodic physical assessments.

Personal source documents are kept in `input/` and are **git-ignored** — they are never published.

## Privacy

This is a single-user personal app. Data entered in the app stays on the device. If hosted
publicly, the plan and body numbers baked into `data.js` are visible to anyone with the URL.
