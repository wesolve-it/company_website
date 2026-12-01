# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static marketing website for wesolve-IT (German-language, targeting small and mid-sized businesses of any sector, mainly in the Nuremberg/Franconia region; see `PRODUCT.md`). Plain HTML pages styled with Tailwind CSS, interactivity via Alpine.js. No bundler, no framework, no tests — pages are served directly (e.g. via Live Server).

## Commands

```bash
npm install          # install dependencies
npm run build        # compile css/tailwind.css -> dist/styles.css (PostCSS + Tailwind + Autoprefixer)
npm run watch        # same, in watch mode — run this during development alongside a live server
```

There is no lint or test setup (`npm test` is a stub).

## Architecture

- **Pages**: top-level HTML files (`index.html`, `kontakt.html`, `leistungen.html`, `referenzen.html`, `impressum.html`, `datenschutz.html`, `thank-you.html`, `quick-check.html`, `404.html`) plus detail pages in `leistungen/` (services) and `referenzen/` (client references). All content is in German.
- **Shared navigation/footer**: `navigation.html` and `footer.html` are partials fetched at runtime by `js/navigation.js`, which prepends the nav to `<body>` and injects the footer into `#footer-placeholder`. Every page must include `js/navigation.js` and a `<div id="footer-placeholder">`. Changes to nav/footer only need to be made in the two partial files.
- **Styling**: `css/tailwind.css` is the Tailwind entry point. It compiles to `dist/styles.css`, which every page links. The compiled `dist/styles.css` is committed. After editing HTML classes or `css/tailwind.css`, rebuild (or have `npm run watch` running) so `dist/styles.css` stays current.
- **Tailwind config**: `tailwind.config.js` mirrors the DESIGN.md palette as flat color tokens (`ink`, `ink-hover`, `night`, `coral`, `coral-text`, `coral-soft`, `orange`, `paper`, `surface`, `warm`, `line`, `muted`, plus dark-mode partners `dark-heading`, `dark-muted`, `dark-line`, `dark-warm`, `dark-accent-text`). Pair light and dark explicitly (e.g. `border-line dark:border-dark-line`). The old `wesolve-green`/`wesolve-accent` ramps have been removed. All pages use `font-text` (Onest, self-hosted in `assets/fonts/`). The `heading`/`body`/`display` font families (Barlow Condensed, Montserrat, Space Grotesk) are still in the config but not shipped; don't use them. Use these tokens instead of raw colors; `DESIGN.md` documents the full visual system.
- **Homepage exception**: `index.html` additionally links `css/home.css`, a hand-written (non-Tailwind, not compiled) stylesheet scoped under `.home-page` with its own CSS custom properties (ink/coral palette). This is the in-progress homepage redesign; the source brief and draft live in `wesolve-design-uebergabe/` (`DESIGN-BRIEFING.md`, `startseitenentwurf.html`). Edit homepage styles there, not via Tailwind tokens.
- **JavaScript**: Alpine.js is loaded exactly once per page via the CDN build (`cdn.jsdelivr.net/npm/alpinejs@3.14.8`, with `defer`). Do NOT additionally load `alpinejs` as an ES module — a second Alpine instance double-initializes all `x-data` trees and breaks the mobile navigation toggle. Alpine directives (`x-data`, `x-show`, etc.) are used inline in the HTML (mobile navigation, FAQ accordions, Referenzen filter).
- **Dark mode**: Tailwind `darkMode: 'class'`. `js/theme.js` must be loaded synchronously in every page `<head>` (right after `dist/styles.css`) — it sets the `dark` class from localStorage/system preference before paint and exposes `window.toggleTheme()`, which the toggle button in `navigation.html` calls. New pages need both the script tag and `dark:` variants on light-specific utilities.
- **Analytics**: each page loads Umami (`cloud.umami.is/script.js`) in `<head>`; CTAs use `data-umami-event`. `js/navigation.js` also injects `js/cookie-consent.js` site-wide — keep both when creating new pages.
- **SEO**: `sitemap.xml` and `robots.txt` at the root; new pages should be added to the sitemap.
