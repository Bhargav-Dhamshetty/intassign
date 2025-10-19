# ReactJS Qualifier Task

Convert the Adobe XD design into a functional, pixel-perfect React JS web application with a mobile-centered layout and clean code.

## Tech stack
- Vite + React 18
- react-router-dom v6
- CSS Modules

## Scripts
- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview build

## Project structure
- `src/components` – Header, Footer, NavBar, Button, Card, Form Input
- `src/pages` – Home, About, Contact
- `src/styles` – Global CSS variables and App shell
- `src/router.jsx` – App routes

## Design tokens
Update `src/styles/global.css` to match the Adobe XD fonts, colors, and spacing. Default font is Inter via Google Fonts.

## How to run
1. Install dependencies
2. Start dev server

## Deployment (Vercel)
1. Push to a public GitHub repo
2. Import repo in Vercel
3. Framework preset: Vite
4. Build command: `vite build` (default)
5. Output directory: `dist`

## Deployment (Netlify)
1. Push to a public GitHub repo
2. New site from Git, pick repo
3. Build command: `vite build`
4. Publish directory: `dist`

SPA fallback (important): add `public/_redirects` with `/* /index.html 200` (already included here).

## Notes
- Navigation links work across Home, About, Contact
- The layout centers a mobile-sized shell with shadow and border
- Adjust sizes to your target device width (e.g., 375–420px)
