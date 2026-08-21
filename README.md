# HelpChess Dashboard

Admin dashboard for HelpChess, built with Next.js (App Router), TypeScript, Tailwind CSS and shadcn/ui.

## Getting Started

```bash
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment Variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `AUTH_SECRET` | Yes (server) | — | Secret used to sign/verify session cookies (HMAC-SHA256). Sessions fail without it. |
| `NEXT_PUBLIC_API_BASE_URL` | No | `http://localhost:3001` | Base URL of the HelpChess backend API. |
| `CROSS_SITE_API` | No | `false` | Set to `true` when the API runs on a different registrable domain in production (e.g. `api.helpchess.io` vs `app.helpchess.com`) so auth cookies survive cross-site requests (`SameSite=None; Secure`). |
| `NEXT_PUBLIC_USER_ROLES` | No | — | Temporary JSON array of role options (`[{"id":"...","name":"..."}]`) until the backend exposes a roles endpoint. |

## Architecture

```
src/
├── app/
│   ├── (dashboard)/        # Authenticated dashboard routes
│   │   ├── layout.tsx      # Reads session cookie, renders app shell
│   │   └── users/          # Users management page
│   ├── api/auth/login/     # Login route handler (proxies to backend)
│   ├── layout.tsx          # Root layout: theme + QueryClient providers
│   └── providers.tsx       # TanStack Query provider setup
├── components/
│   ├── shell/              # App shell / navigation chrome
│   ├── ui/                 # shadcn/ui primitives
│   └── users/              # Users table, search filters, form modal
├── hooks/
│   └── use-users.ts        # TanStack Query hooks for users CRUD
├── lib/
│   ├── api-client.ts       # Typed fetch wrapper for the backend API
│   ├── auth.ts             # Session creation/verification (signed cookies)
│   ├── navigation.ts       # Nav items config
│   └── roles.ts            # Role helpers
├── proxy.ts                # Route protection — redirects unauthenticated requests to /login
└── types/
    └── index.ts            # Shared domain types (User, Donation, etc.)
```

### Authentication

- **Login** (`POST /api/auth/login`): validates the request body, proxies credentials to the backend `/v1/login`, and forwards the allowlisted backend auth cookies (`access_token`, `refresh_token`) to the browser as httpOnly cookies. It also sets an app-level signed session cookie (`hc_session`).
- **Sessions** (`src/lib/auth.ts`): the session cookie is a base64url payload plus an HMAC-SHA256 signature derived from `AUTH_SECRET`. `decodeSession` verifies the signature and expiry; tampered or expired sessions are rejected.
- **Route protection** (`src/proxy.ts`): every non-public route requires a valid session cookie, otherwise the request is redirected to `/login`.

### Backend API access

- **API client** (`src/lib/api-client.ts`): a thin typed wrapper around `fetch` that unwraps the backend's `{ ok, err, data }` envelope into `data` or throws `ApiError`. On a `401` it attempts a single token refresh via `/v1/refresh` (with credentials included) and retries the original request once.
- **Data fetching**: server components call the API client directly; client components use TanStack Query hooks (see below).

## Packages

| Package | Purpose |
| --- | --- |
| [`@tanstack/react-query`](https://tanstack.com/query/latest) | Server-state management for client components. Configured in `src/app/providers.tsx` (30s stale time, 1 retry, no refetch on window focus). Used by `src/hooks/use-users.ts` for listing/creating/updating/deleting users via `useQuery`/`useMutation`. |

## Conventions

- Business failures from the backend arrive as HTTP 200 with `ok: false` — always check the envelope, not just the status code.
- New dashboard pages go under `src/app/(dashboard)/<route>/` and get a nav entry in `src/lib/navigation.ts`.
