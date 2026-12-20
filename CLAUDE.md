# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The portfolio website for Iguana Den Studios, David Waidmann's freelance company. It is aimed at technical recruiters and enterprise employers, and ReasonMCP is presented as a showcase, not a product for sale.

## Commands

```sh
npm run dev      # dev server with HMR
npm run build    # type-check, bundle to dist/, then pre-render the page into dist/index.html
npm run lint     # ESLint over the repo
npm run preview  # serve the built dist/ locally
npx tsc -b       # type-check only
npm run check:domains  # live check of the domain redirects; fails until launch
```

No test runner is set up. `vite` alone does not type-check, so type errors only surface in `npm run build` or `npx tsc -b`.

## Decisions

- **Static site, no backend.** Features that need a server (contact form, booking) must use a link or a hosted third-party service. `VITE_*` environment variables end up in the public bundle.
- **`iguanadenstudios.com` is the canonical domain.** The `.ai` and `.net` domains are to be permanent redirects to it, configured at the host or registrar. They are not separate apps. See `docs/domains.md` for the launch order.
- **Lowercase project names.** The folder and npm package are lowercase; only the GitHub repo is `IguanaDenStudios`.
- **Cyberpunk colors, enterprise restraint.** The palette comes from the owner's Apoth Toxikk Neon V2 editor theme. No glitch text, scanlines, flicker or hacker jargon.
- **Keep the public copy conservative.** No phone number, no details of classified work, and no client deal information.

## Structure

- This is a single page. `src/App.tsx` holds the layout and `src/content.ts` holds projects, jobs, skills and links.
- The build renders the page twice: `vite build` makes the browser bundle, then an SSR build of `src/entry-server.tsx` is run by `scripts/prerender.mjs` to fill `#root`. `src/main.tsx` hydrates that HTML, or renders from scratch under `npm run dev`. Components must therefore render the same output every time (no `Math.random()`, dates or `window` during render).
- TypeScript uses project references: `tsconfig.app.json` covers `src/` (browser) and `tsconfig.node.json` covers `vite.config.ts` (Node). Change the one that matches the code; the root `tsconfig.json` only points to them.
- The app config sets `erasableSyntaxOnly` (no enums, namespaces or constructor parameter properties) and `verbatimModuleSyntax` (type imports need `import type`). Relative imports include the extension, as in `./App.tsx`.
- Theme colors and fonts are CSS custom properties on `:root` in `src/index.css`. The site is dark only. Fonts are self-hosted through `@fontsource`, imported in `src/main.tsx`.
