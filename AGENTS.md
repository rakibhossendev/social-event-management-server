# AGENTS.md

Plain Express 5 + MongoDB API. Node 22, ESM only (`"type": "module"`). No TypeScript, no ORM, no lint/format/typecheck configured — don't invent or add tooling unless asked.

## Conventions

- **No JSDoc or type annotations.** Plain JavaScript with `//` comments only; there are no `interfaces/` typedef files. Don't reintroduce `@param`/`@returns`/`@typedef` blocks.
- Keep the route one-liner comments (`// GET /all-events — ...`) — they mark legacy response quirks.

## Commands

- `npm run dev` — `node --watch index.js` (auto-restart; no nodemon)
- `npm start` — `node index.js`
- `npm test` — `node --test "tests/*.test.js"` (offline smoke tests, no DB needed)
- Single file: `node --test tests/smoke.test.js`; single case: `node --test --test-name-pattern "<name>" tests/smoke.test.js`
- There is no lint / typecheck / format command. Verification = `npm test`.

## Boot & environment

- Entry `index.js`: awaits `connectToMongoDB()` → `createExpressApp()` (`src/app/app.js`) → `startServer()` (`src/server/server.js`).
- `.env` is loaded only through `import "dotenv/config"` in `src/config/env.config.js`; read env solely via the exported `env` object, never `process.env` directly. Required: `MONGODB_URL`, `CLIENT_BASE_URL`; `PORT` defaults to 5000. No `.env.example`.
- Mongo connection failure is intentionally swallowed: the server starts anyway and DB routes answer 500 `MongoDB collection is not initialized` (via `src/helpers/collection.helper.js`).

## API contract — legacy quirks are deliberate, do not "fix"

- No `/api` prefix. Routers are aggregated in `src/app/routes.js`; features follow `src/modules/<name>/{routes,controller,service}.js`.
- Successful `GET /all-events`, `/event/:id`, `/my-events/:email` responses carry `success: false` (matches the frontend contract).
- 401 bodies are plain `{ message }` with exact legacy wording — two different spellings exist, both asserted in tests.
- `GET /` returns plain text `Express Server was running`, not JSON.
- Envelopes come from `src/utils/apiResponse.js`. Controllers are wrapped in `asyncHandler` (`src/utils/asyncHandler.js`) with a per-route fallback message; thrown `AppError`s render through `src/middlewares/errorHandler.js`. User-facing strings live in `src/constants/messages.js`, codes in `errorCodes.js`, collection names in `collections.js` (DB `social-event-management`, collections `add-event`, `joined-event`).

## Auth

- Protected routes use `src/middlewares/verifyJWTToken.js` (jose): it fetches JWKS from `${CLIENT_BASE_URL}/api/auth/jwks`, so verifying a real token requires the client app to be running. Missing/invalid/unverifiable token → 401; verification failure never falls through to `next()`.
- Tests only exercise the 401 paths and never reach the JWKS endpoint — keep it that way.

## Tests

- `tests/smoke.test.js` builds the app with `createExpressApp()` **without** a DB and asserts the uninitialized-DB 500 responses. Don't connect MongoDB in tests and don't "fix" those assertions.
- Keep tests offline and deterministic (random port via `app.listen(0)`).

## Data quirks

- Dates are stored as `YYYY-MM-DD` strings and filtered with `$gte` (string comparison, not BSON dates).
- Two "today" helpers in `src/utils/date.util.js`: `getTodayDhaka` (Asia/Dhaka) for upcoming-event filters, `getTodayISO` (UTC) for `/my-events/:email`. Preserve the per-endpoint choice.

## Deploy

- Vercel: `vercel.json` builds `index.js` with `@vercel/node` and routes `/(.*)` to it. `index.js` is dual-purpose: its `startServer(app)` side effect serves `npm start` locally, and its default export (the Express app) is what Vercel imports — keep both.
- Graceful shutdown (SIGINT/SIGTERM closes server + Mongo) lives in `src/server/server.js`.
