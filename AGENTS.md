# Sineen Piercing — AGENTS.md

## Project
Single-page React (Vite) + Tailwind CSS v4 website for a piercing business. Static frontend only, no backend.

## Commands
- `npm run dev` — start Vite dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview production build
- `npm run lint` — lint with oxlint (not eslint)
- Push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`

## Key setup
- Tailwind v4 Vite plugin: CSS uses `@import "tailwindcss"` (no `@tailwind` directives, no `tailwind.config.js`)
- `vite.config.js` sets `server.fs.allow: ['..']` — needed to serve `photos/` (outside `src/`)
- No type checking (no tsconfig, plain `.jsx` files)
- No test framework configured

## Architecture
- Entry: `src/main.jsx` → `App.jsx`
- Sections: `Hero`, `Gallery`, `FloatingButtons`, `Footer` in `src/components/`
- Gallery photos loaded dynamically via `import.meta.glob('/photos/**/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url' })` in `src/data/photos.js`
- Logo imported directly: `src/assets/logo.png`
- Photo files live in `/photos/` at repo root (includes `more photos/` subdirectory)
- Source is in `src/`; everything else at repo root

## Social links
Hardcoded throughout components:
- WhatsApp: `https://api.whatsapp.com/send?phone=972528458546`
- Instagram: `https://www.instagram.com/piercing.by.sineen/`
