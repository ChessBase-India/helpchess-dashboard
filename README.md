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
| `COOKIE_DOMAIN` | No | `undefined` (host-only) | Cookie domain (e.g. `.helpchess.org` in production) so auth cookies are shared across sibling subdomains (e.g. `dashboard.helpchess.org` and `api.helpchess.org`). Leave unset in local development. |

## Architecture

```
src/
├── app/
│   ├── (dashboard)/        # Authenticated dashboard routes
│   │   ├── layout.tsx      # Reads session cookie, renders app shell
│   │   ├── settings/       # Account profile, RBAC permissions, system health
│   │   └── users/          # Users management page with RBAC checks
│   ├── api/auth/
│   │   ├── login/          # Login route handler (proxies to backend /v1/login)
│   │   └── logout/         # Logout route handler (invalidates /v1/logout & clears cookies)
│   ├── layout.tsx          # Root layout: theme + QueryClient providers
│   └── providers.tsx       # TanStack Query provider setup
├── components/
│   ├── shell/              # App shell / navigation chrome
│   ├── ui/                 # shadcn/ui primitives
│   └── users/              # Users table, search filters, dynamic form modal
├── hooks/
│   ├── use-auth.ts         # Query hooks for current user (/v1/me), healthz, and RBAC permissions
│   ├── use-roles.ts        # TanStack Query hook for dynamic backend roles (/v1/roles)
│   └── use-users.ts        # TanStack Query hooks for users CRUD (/v1/users)
├── lib/
│   ├── api-client.ts       # Typed fetch wrapper for backend API (GET, POST, PATCH, DELETE)
│   ├── auth.ts             # Session creation/verification (signed cookies)
│   ├── navigation.ts       # Nav items config
│   └── roles.ts            # Role codes and permission helpers
├── proxy.ts                # Route protection — redirects unauthenticated requests to /login
└── types/
    └── index.ts            # Shared domain types (User, Role, Donation, etc.)
```

### Authentication & Authorization

- **Login** (`POST /api/auth/login`): validates the request body, proxies credentials to the backend `/v1/login`, and forwards the allowlisted backend auth cookies (`access_token`, `refresh_token`) to the browser as httpOnly cookies with `COOKIE_DOMAIN`. It also sets an app-level signed session cookie (`hc_session`).
- **Logout** (`POST /api/auth/logout`): calls backend `/v1/logout` to invalidate server sessions, clears all auth cookies (`access_token`, `refresh_token`, `hc_session`), and clears TanStack Query cache.
- **Sessions** (`src/lib/auth.ts`): the session cookie is a base64url payload plus an HMAC-SHA256 signature derived from `AUTH_SECRET`. `decodeSession` verifies the signature and expiry; tampered or expired sessions are rejected.
- **User Profile & RBAC** (`src/hooks/use-auth.ts`): fetches active user profile from `/v1/me` with populated role data and permissions (`users.read`, `users.write`, admin superuser bypass). Protects write actions throughout the UI.
- **Route protection** (`src/proxy.ts`): every non-public route requires a valid session cookie, otherwise the request is redirected to `/login`.

### Backend API access

- **API client** (`src/lib/api-client.ts`): a thin typed wrapper around `fetch` that unwraps the backend's `{ ok, err, data }` envelope into `data` or throws `ApiError`. On a `401` it attempts a single token refresh via `/v1/refresh` (with credentials included) and retries the original request once. Supports `get`, `post`, `patch`, and `delete`.
- **Data fetching**: server components call the API client directly; client components use TanStack Query hooks (`useUsersQuery`, `useRolesQuery`, `useMeQuery`, `useHealthzQuery`).

## Packages

| Package | Purpose |
| --- | --- |
| [`@tanstack/react-query`](https://tanstack.com/query/latest) | Server-state management for client components. Configured in `src/app/providers.tsx` (30s stale time, 1 retry, no refetch on window focus). Used by `src/hooks/` for querying and mutating backend resources. |

## Conventions

- All statements must use block curly braces (enforced by `curly` lint rule).
- Business failures from the backend arrive as HTTP 200 with `ok: false` — always check the envelope, not just the status code.
- New dashboard pages go under `src/app/(dashboard)/<route>/` and get a nav entry in `src/lib/navigation.ts`.
