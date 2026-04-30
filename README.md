# PixelPlay — Hebrew RTL Landing Preview

A modern, Hebrew RTL landing page built as a **client design preview**. Dark premium aesthetic, gold accents, fully responsive, mobile-first.

> ⚠️ This is a **design preview only** — original copy, original layout, no real-money / gambling content. Built for portfolio / mockup purposes.

## Tech Stack

- ⚡ **Vite** — fast dev server & build
- ⚛️ **React 18** + React Router
- 🎨 **Tailwind CSS** — custom theme (dark + gold)
- 🌐 **Hebrew RTL** — full right-to-left support

## Pages

1. **`/`** — Home / Download (8 sections: hero, trust, devices, steps, benefits, FAQ, footer)
2. **`/about`** — About page (story, stats, values, CTA)

## Quick Start

```bash
# install dependencies
npm install

# run dev server
npm run dev

# build for production
npm run build

# preview production build
npm run preview
```

Open http://localhost:5173 in your browser.

## Project Structure

```
pixelplay/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx       # sticky nav with mobile menu
│   │   └── Footer.jsx       # links, disclaimer, social
│   ├── pages/
│   │   ├── Home.jsx         # all 8 landing sections
│   │   └── About.jsx        # story, stats, values
│   ├── index.css            # Tailwind + custom utilities
│   └── main.jsx             # entry + router
├── index.html               # RTL setup, Google Fonts
├── tailwind.config.js       # custom theme tokens
├── vite.config.js
└── package.json
```

## Customization

### Colors
Edit `tailwind.config.js` to swap the gold palette or the `ink` (dark) palette.

### Fonts
Currently uses **Heebo** (display) + **Assistant** (body) from Google Fonts. Swap in `index.html` and `tailwind.config.js`.

### Logo
Replace the gradient "P" tile in `Header.jsx` and `Footer.jsx` with a real logo image.

## Deploy

### Vercel (recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
Drag the `dist` folder (after `npm run build`) to netlify.com/drop.

### GitHub Pages
Add `base: '/repo-name/'` to `vite.config.js`, then deploy `dist`.

## License
Preview / mockup. Use freely as a starting point.
