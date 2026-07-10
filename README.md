# Ember Atelier

A dark-editorial marketing site for a slow-burning candle brand. Built as a
minimum-viable landing surface with a signature scent quiz.

## Stack

- Vite 5 + React 18 + TypeScript
- Tailwind CSS 3
- React Router 6
- Framer Motion, GSAP, Lenis (smooth scroll)
- Three.js (ambient particle hero)
- Lucide icons, clsx, class-variance-authority

## Scripts

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # -> /dist
npm run preview
```

`npm run build` produces a static `/dist` folder ready for Vercel, Netlify,
Cloudflare Pages, or cPanel upload.

## Structure

```
src/
  animations/    framer-motion variants
  components/    hero, quiz, scent, ritual, journal, newsletter, footer, ui, layout
  data/          scent + quiz content
  hooks/         useLenis
  lib/           cn util
  pages/         Home, NotFound
  styles/        globals.css (tailwind entry)
  utils/         formatters
```
