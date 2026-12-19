# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The portfolio website for Iguana Den Studios, a freelance company. `src/App.tsx`, its styles and `README.md` are still the stock Vite template and are meant to be replaced.

## Commands

```sh
npm run dev      # dev server with HMR
npm run build    # type-check (tsc -b), then bundle to dist/
npm run lint     # ESLint over the repo
npm run preview  # serve the built dist/ locally
npx tsc -b       # type-check only
```

No test runner is set up. `vite` alone does not type-check, so type errors only surface in `npm run build` or `npx tsc -b`.

## Decisions

- **Static site, no backend.** Features that need a server (contact form, booking) must use a link or a hosted third-party service. `VITE_*` environment variables end up in the public bundle.
- **`iguanadenstudios.com` is the canonical domain.** The `.ai` and `.net` domains are to be permanent redirects to it, configured at the host or registrar. They are not separate apps.
- **Lowercase project names.** The folder and npm package are lowercase; only the GitHub repo is `IguanaDenStudios`.

## Structure

- This is a client-rendered single-page app: `index.html` loads `src/main.tsx`, which mounts `App` into `#root`. There is no router and no pre-rendering, so the served HTML has no page content.
- TypeScript uses project references: `tsconfig.app.json` covers `src/` (browser) and `tsconfig.node.json` covers `vite.config.ts` (Node). Change the one that matches the code; the root `tsconfig.json` only points to them.
- The app config sets `erasableSyntaxOnly` (no enums, namespaces or constructor parameter properties) and `verbatimModuleSyntax` (type imports need `import type`). Relative imports include the extension, as in `./App.tsx`.
- Theme colors and fonts are CSS custom properties on `:root` in `src/index.css`, with dark values overridden under `prefers-color-scheme: dark`. Change both when editing a color.
- Icons are symbols in one sprite, `public/icons.svg`, used as `<use href="/icons.svg#github-icon">`. Files in `public/` are served from the site root; files in `src/assets/` are imported and bundled.
