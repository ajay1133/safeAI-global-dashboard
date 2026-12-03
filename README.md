# SafeAI Usage Dashboard

File-backed Express and Socket.IO API with a React 19.3 dashboard.

## Preview

The dashboard streams service usage metrics and supports date, search, and multi-service filters.

![SafeAI usage dashboard](screenshots/dashboard.jpg)

### Sign in

![SafeAI sign-in screen](screenshots/login.jpg)

### Filters

| Expanded service selector | Date range and search |
| --- | --- |
| ![Expanded service selector](screenshots/service-filter-open.jpg) | ![Date range and search filters](screenshots/date-search-filters.jpg) |

## Run locally

1. Install dependencies: `npm install`, then `npm install --prefix server` and `npm install --prefix client`.
2. Copy `.env.example` to `.env` in both `server/` and `client/` and set a private `JWT_SECRET` and `DEMO_PASSWORD` in the server environment.
3. Start both apps with `npm run dev` (server on port 4000, client on port 5173).
4. Sign in using an active email from `server/data/users.json` and the server's `DEMO_PASSWORD` (default: `ChangeMe123!`). User 4 is disabled.

The server reads users and usage rows directly from `server/data/`. Authenticated Socket.IO clients receive filtered snapshots immediately and every 15 seconds. HTTP endpoints are also available at `/api/auth/login`, `/api/services`, and `/api/usage`.

## Tests

Run `npm test` for the server Jest unit tests. The React compiler is enabled through the Vite React plugin; components do not use `useMemo` or `useCallback`.
