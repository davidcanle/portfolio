# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Single-page personal portfolio in Spanish. Static Astro 4 site with Tailwind CSS 3 and daisyUI 4; no UI framework.

## Commands

```sh
npm run dev              # dev server at localhost:4321
npm run build            # astro check (types) + astro build, output in dist/
npm run preview          # serve the built site
npm run astro -- check   # type check only
```

There is no linter and no test suite; `npm run build` is the verification step.

Under WSL, `npm` may resolve to the Windows install (`/mnt/c/Program Files/nodejs`), with no Linux `node` available. Run tools through `npm run` rather than calling `node` directly.

## Architecture

- `src/pages/index.astro` is the only page. It composes every section inside `Layout.astro`, and holds the intro text and the wave SVGs that frame the experience section.
- **Content lives in the components**, as constants in the frontmatter: `EXPERIENCE` (`Experience.astro`), `FRONT_SKILLS` / `BACK_SKILLS`, `PROYECTS` (`Proyects.astro`) and `LINKS` (`Header.astro`). Each list component maps its data to an item component (`ExperienceItem`, `Skill`, `Proyect`). The "¿Dónde he adquirido...?" bullets are in the markup of the skills components.
- **CV facts are repeated** in several places: the intro in `index.astro`, the meta description in `Layout.astro`, the experience and skills components, and the downloadable `public/cv-david-canle.pdf`. Update them together.
- Sections use `SectionContainer` (anchor `id` plus `scroll-mt` for the sticky header) and `SectionTitle` (named slots `icon` and `after`). The `id`s must match the `href`s in `Header.astro`.
- The existing spelling `Proyect` / `Proyects` is used in file and component names.

### Styling

- Style with Tailwind utilities only: no `<style>` blocks, inline `style` attributes or custom CSS. Shared tokens (the `surface` dark background, the Onest font) go in `tailwind.config.mjs`.
- daisyUI is used mainly for the experience timeline. Its `base` styles are disabled, so page background and text colors come from the `body` classes and from each component.
- Some daisyUI timeline rules are overridden with `!` utilities in `ExperienceItem.astro`.

### Dark mode

Class-based (`darkMode: 'class'`, `.dark` on `<html>`), stored in `localStorage` under `color-theme`, with the system preference as fallback. Two scripts share that logic and must stay in sync: the inline one in the `Layout.astro` head (sets the class before paint) and `public/darkmode.js` (toggle button, relies on the `theme-toggle*` ids in `Header.astro`).

`dark:` utilities do not apply on the `<html>` element itself with this setup; put them on `body` or below.
