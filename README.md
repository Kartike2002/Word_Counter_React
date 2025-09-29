# Count Words (React + Vite)

Small React app that counts characters (excluding whitespace) and sentences from user input.

## Features
- Live character count (whitespace excluded)  
- Live sentence count (splits on `.`, `?`, `!`)  
- Clear/Delete button to reset input  
- Built with Vite, React, optional Tailwind CSS

## Quick start
1. Install:
```bash
npm install
```
2. Dev server:
```bash
npm run dev
```
3. Build:
```bash
npm run build
```
4. Lint (if configured):
```bash
npm run lint
```

## Important files
- src/App.jsx — main UI and counting logic  
- src/App.css — app styles (if using Tailwind, ensure proper directives)  
- src/main.jsx — React bootstrap  
- package.json — scripts & deps  
- tailwind.config.js — Tailwind purge/paths (if using Tailwind)

## Tailwind / CSS notes (quick fixes)
- If not using Tailwind: add to src/App.css:
```css
body {
  margin: 0;
  padding: 0;
}
```
- If using Tailwind, in src/App.css:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply m-0 p-0;
}
```
Make sure src/App.css is imported in src/main.jsx or src/index.js and restart the dev server after changes. Confirm tailwind.config.js includes "src/**/*.{js,jsx,ts,tsx}".

## Where to edit
- Change counting logic: src/App.jsx  
- Change styling: src/App.css

## License
Project files are under your repository license.
