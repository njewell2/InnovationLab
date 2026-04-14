# InnoLab Interactive Slides

A reusable, browser-based presentation interface designed to replace static PowerPoints for sales and account conversations.

## What this includes

- A reusable slide engine with multiple slide types (`hero`, `cards`, `timeline`, `compare`, `cta`)
- A complete InnovationLab deck for account executives
- A starter `template` deck that can be copied for future topics
- Speaker notes toggle for presenter mode
- Keyboard navigation (`Left` and `Right` arrows)

## Files

- `index.html`: app shell and layout regions
- `styles.css`: visual language, responsive behavior, and animations
- `app.js`: data-driven deck model and rendering logic

## Run locally

Open `index.html` directly, or use a simple local server:

```bash
python3 -m http.server 5173
```

Then open `http://localhost:5173`.

## Reusing for future presentations

1. Open `app.js`.
2. Duplicate the `template` object inside `presentations`.
3. Rename the key and update `title`, `context`, and `slides` content.
4. Keep `type` values to available slide types, or add a new renderer in `slideBody()`.

## Suggested next enhancements

- Add chart components for live KPI snapshots
- Add URL query support for deep-linking specific slides
- Store presentations as external JSON files for non-developers to edit
