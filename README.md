# Dar Zeitoun (full-stack sample project)

A sample restaurant site, not a real restaurant and not client work.

**Live demo:** https://ahmed-hussien-samples.github.io/dar-zeitoun/
**API:** https://dar-zeitoun-api.ahmed-hussien-portfolio-587.workers.dev/api/health

## Stack
- **Frontend** (`web/`): React 19 + Vite + TypeScript, Tailwind CSS v4, shadcn-style components, React Router, English and Arabic (RTL), light and dark mode.
- **Backend** (`api/`): Hono REST API on Cloudflare Workers, Zod validation, Neon serverless Postgres (`dz_bookings`).

## What the backend does
- `POST /api/bookings`: validates the request and stores it. Capacity is 64 seats per half-hour slot across all visitors; the capacity check and the insert are one SQL statement, so two requests cannot oversell a slot (409 `full`).
- `GET /api/bookings`, `DELETE /api/bookings/:id`: a visitor sees and cancels only their own requests (anonymous workspace ID kept in the browser, sent as `X-Workspace`).
- `GET /api/availability?date=`: seats left per slot.
- No email is sent in this demo. The original Next.js version used Resend; that code is in git history (commit 7ec5c13).

Do not enter real personal data. Arabic copy needs a native review.

## Run locally
    cd api && npm install && DATABASE_URL=postgres://... ADMIN_KEY=dev npm run dev
    curl -X POST localhost:8787/api/migrate -H 'X-Admin: dev'
    cd web && npm install && VITE_API_URL=http://localhost:8787 npm run dev

## Deploy
API: `wrangler secret put DATABASE_URL`, `wrangler secret put ADMIN_KEY`, `wrangler deploy`. Web: build with `VITE_BASE=/dar-zeitoun/ VITE_API_URL=<api url>`, publish `dist/` (copy `index.html` to `404.html`).
