# AGENTS.md

## Project
- Single-page marketing site for "Maison Éclat" built with Vite 8, React 19, TypeScript (~6.0), ESLint 10, and Tailwind CSS 4.
- Runtime entry flow: `index.html` -> `src/main.tsx` -> `src/App.tsx`.
- `src/App.tsx` composes the page from layout and section components: `src/components/layout/` (`Header`, `Footer`) and `src/components/sections/` (`Hero`, `About`, `Services`, `Reason`, `Testimonial`, `Contact`).
- Shared UI primitives live in `src/components/ui/` (e.g. `button-primary.tsx`, `scroll-to-top.tsx`). Shared types live in `src/types/`. Static assets are served from `public/` (e.g. `public/img/`).

## Commands
- Install deps: `npm install` (lockfile: `package-lock.json`).
- Dev server: `npm run dev` (Vite).
- Production build: `npm run build` (runs `tsc -b && vite build`; type/build errors from TS project references will fail the build).
- Lint: `npm run lint` (runs `eslint .`).
- Preview built app: `npm run preview`.
- No test script or test framework is configured.

## Tooling / repo quirks
- TypeScript uses project references: root `tsconfig.json` references `tsconfig.app.json` (`src`, bundler resolution, `jsx: react-jsx`, strict unused checks, `noEmit`, `allowImportingTsExtensions`, `verbatimModuleSyntax`) and `tsconfig.node.json` (`vite.config.ts`, Node types). `tsc -b` writes build info under `node_modules/.tmp/`.
- ESLint is flat-config (`eslint.config.js`) via `@eslint/js`, `typescript-eslint` recommended (not type-aware), `eslint-plugin-react-hooks` flat recommended, and `eslint-plugin-react-refresh` Vite config; `dist/` is ignored.
- Tailwind CSS 4 is wired through `@tailwindcss/vite` in `vite.config.ts`; styling/theme tokens are defined in `src/index.css` using CSS-first `@import "tailwindcss"` and `@theme` (no `tailwind.config.*`).
- `README.md` is the generic Vite template and is not authoritative for this app's behavior or structure.
