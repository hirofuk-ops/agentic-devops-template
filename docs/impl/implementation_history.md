Implementation History

This document records key implementation steps, decisions and files added during the project work.

2026-01-13: Frontend local-run fixes
- Added `front/src/local-spark/hooks.ts` to shim `@github/spark` `useKV` using localStorage.
- Updated `front/vite.config.ts` to alias `@github/spark` to the local shim.
- Seeded sample products in `front/src/App.tsx` and adjusted `ProductCard` rendering.

2026-01-13: Data design and migrations
- Added ERD and schema in `docs/design/design_data.md`.
- Created migration SQL in `data/migrations/` (products, orders, product_tags, indexes, unique constraints).
- Created seed SQL scripts in `data/seeds/` and idempotentized them.
- Added maintenance scripts for duplicate detection and cleanup.

2026-01-13: Backend skeleton
- Created `back/` skeleton with Azure Functions structure.
- Implemented `back/src/config.ts` and `back/src/db.ts` (DB pool). Hardened `db.ts` with retries.
- Added function stubs `back/functions/products/*` and `back/functions/orders/*`.

2026-01-13: Local dev and CI
- Implemented local mock server (`back/src/local-mock-server.ts` and JS bridge) and `npm run dev` script.
- Added unit tests (`back/tests/*`) and Jest config.
- Added CI workflow `.github/workflows/back-tests.yml` to run typecheck, tests and upload coverage.

2026-01-14: Deployment docs
- Expanded `back/deployment.md` with Azure CLI, `azd`, and GitHub Actions guidance.
- Added `docs/ops/azd-deployment.md` for azd quick flow.

Notes and next steps
- Add linting rules and integrate ESLint/Prettier in CI.
- Harden DB code paths for production connection retries and credential rotation.
- Add integration tests that exercise the real database in a staging environment.
