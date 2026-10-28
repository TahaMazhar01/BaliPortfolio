# Working on BaliPortfolio

The user authorized syncing completed changes to GitHub `main`. Fetch first, preserve remote changes, test, then commit and push. This checkout is now the canonical Next.js application. Edit `src/` and `public/assets/`, not the pre-migration `dist/` snapshot or the previous go-connectivo-portfolio directory. Keep visual references, colors, typography and mobile layout intact unless the user requests changes. Form backend and dashboard are intentionally deferred.

Use full-document links until DOM animation modules support teardown; see README. Never initialize DOM-mutating animation scripts before React hydration.
