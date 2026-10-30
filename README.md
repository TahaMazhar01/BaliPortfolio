# Go Connectivo / BaliPortfolio

Next.js 16 + React 19 + TypeScript portfolio. The current application source is **src/** and its local images, fonts, styles and animation scripts are in **public/assets/**.

## Run

Node.js 20.9+ is required.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production preview:

```sh
npm run typecheck
npm run build
npm start
```

## Architecture

- `src/pages/`: 10 prerendered React/TypeScript pages using Next.js Pages Router.
- `src/components/`: shared header, footer, navigation, project brief and preview dialogs.
- `src/data/pages.json`: page metadata, original stylesheet order and animation entry points.
- `src/pages/_document.tsx`: server-rendered body classes and styles to preserve first-paint layout.
- `src/pages/_app.tsx`: initializes existing GSAP/Canvas/gallery behavior sequentially after hydration.
- `public/assets/`: original local artwork, CSS, fonts, JS and attribution manifests.
- `components/ui/`: reference components supplied during design work; not application imports.
- `dist/`: frozen pre-migration static snapshot for rollback/comparison. Do not edit or deploy it for new changes.

Portfolio links deliberately use full-document navigation. Existing animation modules move DOM nodes and own document-level observers; a fresh document safely releases that state on navigation. Do not switch these links to `next/link` until those modules have explicit mount/unmount cleanup. The portfolio uses Pages Router to retain these document-scoped animations; this is a Next.js application, not a static HTML iframe or HTML injection wrapper. Pages are authored in TSX and shared UI is React components.

Routes: `/`, `/work`, `/expertise`, `/studio`, `/contact`, and `/project-{schedio,safequote,hrms,frontier,school}`. Old `.html` URLs redirect to their equivalent clean route.

## Scope

Design, responsive layouts, animations and current project-brief modal are preserved. AI demos use sample data and do not call a live AI backend. No submissions database, authentication or admin dashboard is implemented yet; those are the next phase. The contact form retains its existing email-brief behavior.

Use a Next.js/Node-capable host (e.g. Vercel or `npm run build` + `npm start`). The previous static `dist/` hosting setup is not the new deployment target.

## Checks

`npm run typecheck` and `npm run build` are required. Browser regression checks are in `scripts/`; run them against a running server. Install a Playwright browser with `npx playwright install chromium` if Chrome is unavailable.

### AI analytics showcase
The home AI tab adapts the supplied Analytics Bento component in src/components/ui/analytics-bento.tsx. All metrics are illustrative sample data. Tailwind utilities compile only for that component and are scoped to .ai-dashboard; no global reset is installed. Run npm run build:dashboard after editing its classes or src/styles/ai-dashboard.layout.css (also runs automatically during npm run build). The surrounding site keeps its existing CSS and animations.

### Stable local preview (Windows)
After `npm run build`, run `powershell -NoProfile -ExecutionPolicy Bypass -File scripts/start-preview.ps1`.
This starts a hidden Node process independently of the terminal and avoids starting a duplicate on port 3000.
Logs are in `%TEMP%\connectivo-preview`. The script prints the process ID.
For a new production build, stop that specific preview PID first, build, then launch the script again; do not overwrite `.next` while the production server is serving it.
Use `npm run dev` instead when actively editing and hot reload is needed. Run only one server on port 3000.
