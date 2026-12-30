# AOD Stores

AOD Stores is a housewares store — a marketplace for home goods where shoppers can browse and buy homeware products, and sellers can list their own. It is a full-stack React application built with TanStack Start (SSR, file-based routing), Tailwind CSS v4, Drizzle ORM on PostgreSQL (Neon), and Better Auth.

> **Status:** early-stage, frontend-first. The storefront, authentication shell, and onboarding flow are in place; product/catalog data is still hardcoded placeholder content and onboarding data is not yet persisted (see [Known limitations](#known-limitations)).

## Features

- **Storefront home page** (`/`) — autoplaying hero carousel (Embla), Top Seller Picks, New Arrivals, Browse Categories (Kitchen & Dining, Furniture, Bedding & Bath, Decor & Lighting, Storage & Organization, Appliances), a worldwide-regions section, and footer, under a shared navbar layout.
- **Authentication** (`/login`, `/signup`) — Better Auth with email/password and Google sign-in, backed by Drizzle. Google sign-in is wired up end-to-end; the email button is currently a stub (see limitations).
- **Onboarding** (`/onboarding`) — multi-step wizard with animated transitions and per-role flows:
  - Buyer: profile → category interests & budget
  - Seller: profile → business details → product categories & order volume
- **Custom 404 page** for unmatched routes (client-side and direct server hits).
- **shadcn/ui component library** — ~50 Radix-based primitives in `src/components/ui/` (buttons, dialogs, forms, tables, charts, sidebar, etc.), ready for future admin/dashboard pages.
- **SEO config** — centralized meta/Open Graph/Twitter/favicon definitions in `src/seo.ts`, consumed by the root route.

## Tech stack

| Layer     | Technology                                                                                           |
| --------- | ---------------------------------------------------------------------------------------------------- |
| Framework | TanStack Start + TanStack Router (SSR, file-based routing), Vite 7, Nitro                            |
| UI        | React 19, Tailwind CSS v4, shadcn/ui (Radix), Phosphor & Lucide icons, Framer Motion, Embla Carousel |
| Forms     | react-hook-form + Zod                                                                                |
| Auth      | Better Auth (email/password, Google OAuth, admin plugin)                                             |
| Database  | PostgreSQL via Drizzle ORM (`@neondatabase/serverless` Neon HTTP driver)                             |
| Language  | TypeScript (strict), path alias `~/` → `src/`                                                        |

## Prerequisites

- [Bun](https://bun.sh) (lockfile is `bun.lock`; Node 18+ with npm also works)
- A PostgreSQL database — a [Neon](https://neon.tech) database works out of the box, since the connection uses the Neon serverless driver

## Quick start

### 1. Install dependencies

```bash
bun install
# or: npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Fill in `.env` (see [Environment variables](#environment-variables)). At minimum `DATABASE_URL` and a 32+ character `SESSION_SECRET` are required — the app validates these on startup and fails fast with a descriptive error if they're missing.

### 3. Set up the database

```bash
bun run db:generate   # generate migrations from the Drizzle schema
bun run db:push       # apply the schema to your database
# optional: bun run db:studio   # open Drizzle Studio
```

### 4. Start the dev server

```bash
bun run dev
```

Open http://localhost:5173 (Vite is configured on port 5173 in `vite.config.ts`).

## Environment variables

| Variable               | Required           | Description                                                                              |
| ---------------------- | ------------------ | ---------------------------------------------------------------------------------------- |
| `DATABASE_URL`         | Yes                | PostgreSQL connection string (Neon connection string recommended). Validated at startup. |
| `SESSION_SECRET`       | Yes                | Secret of at least 32 characters. Validated at startup.                                  |
| `BETTER_AUTH_URL`      | For auth           | Base URL of the app, e.g. `http://localhost:5173`. Used by Better Auth.                  |
| `GOOGLE_CLIENT_ID`     | For Google sign-in | Google OAuth client ID.                                                                  |
| `GOOGLE_CLIENT_SECRET` | For Google sign-in | Google OAuth client secret.                                                              |
| `NODE_ENV`             | No                 | `development` / `production`.                                                            |

> Note: `.env.example` also contains legacy template variables (`VITE_API_URL`, `DB_HOST`, …) that are no longer used by the app.

## Available scripts

| Script                                    | Description                                                          |
| ----------------------------------------- | -------------------------------------------------------------------- |
| `bun run dev`                             | Start the development server (port 5173)                             |
| `bun run build`                           | Build for production                                                 |
| `bun run serve`                           | Preview the production build                                         |
| `bun run deploy`                          | Build and deploy to Cloudflare Workers (Wrangler)                    |
| `bun run preview:cf`                      | Build and preview locally on the Cloudflare runtime (`wrangler dev`) |
| `bun run test`                            | Run tests with Vitest                                                |
| `bun run db:generate`                     | Generate Drizzle migrations from the schema                          |
| `bun run db:migrate`                      | Apply migrations                                                     |
| `bun run db:push`                         | Push the schema directly to the database                             |
| `bun run db:studio`                       | Open Drizzle Studio                                                  |
| `bun run lint` / `bun run lint:fix`       | Run ESLint (optionally auto-fix)                                     |
| `bun run format` / `bun run format:check` | Format / check formatting with Prettier                              |

## Deploying to Cloudflare Workers

The app builds with Nitro's `cloudflare-module` preset (see `vite.config.ts`) and deploys via Wrangler (`wrangler.jsonc`, Worker name `aod-stores`, static assets from `.output/public`).

```bash
# 1. Log in to Cloudflare (one-time, opens your browser)
bunx wrangler login

# 2. Set secrets (values are prompted, never committed)
bunx wrangler secret put DATABASE_URL
bunx wrangler secret put SESSION_SECRET
bunx wrangler secret put BETTER_AUTH_URL   # e.g. https://aod-stores.<subdomain>.workers.dev

# 3. Build and deploy
bun run deploy
```

`DATABASE_URL` must be reachable from Cloudflare Workers — use a hosted Postgres connection string (e.g. a Neon pooled endpoint), not the local Podman container. For local Cloudflare-runtime preview, copy secrets into a gitignored `.dev.vars` file and run `bun run preview:cf`.

## Project structure

```
src/
├── components/
│   ├── auth/              # Auth page (login/signup) and modals
│   ├── home/              # Storefront sections: hero, seller picks, new arrivals, categories, worldwide, footer
│   ├── onboarding/        # Multi-step onboarding wizard (buyer & seller flows)
│   ├── shared/            # Navbar, 404 page
│   └── ui/                # shadcn/ui primitives (Radix)
├── db/
│   ├── schema/
│   │   ├── auth.ts        # Better Auth tables: user, session, account, verification
│   │   ├── categories.ts  # Product categories table
│   │   └── index.ts       # Schema barrel export (used by Drizzle Kit)
│   └── connection.ts      # Drizzle + Neon client instance
├── hooks/                 # Shared hooks (e.g. use-mobile)
├── lib/
│   ├── auth.ts            # Server-side Better Auth instance
│   ├── auth-client.ts     # Client-side Better Auth client
│   └── utils.ts           # `cn()` class-name helper
├── routes/
│   ├── __root.tsx         # Root layout: document shell, SEO head, devtools
│   ├── (public)/_public/  # Public layout (navbar) + home page
│   ├── login.tsx / signup.tsx
│   ├── onboarding/        # Onboarding route
│   ├── api/auth/$.ts      # Better Auth request handler
│   └── $.tsx              # Catch-all 404 route
├── server/                # Server functions (reserved; currently empty)
├── styles/app.css         # Tailwind v4 theme (fonts: Manrope, Urbanist, Inter)
├── app.config.ts          # App name/description, asset preconnects
├── env.ts                 # Zod-validated environment variables
├── middleware.ts          # Auth middleware (defined, not yet attached to routes)
├── router.tsx             # Router factory
└── seo.ts                 # Centralized SEO/meta configuration
```

## Routes

| Path                | Description                                    |
| ------------------- | ---------------------------------------------- |
| `/`                 | Storefront home page                           |
| `/login`, `/signup` | Log in / create an account (shared `AuthPage`) |
| `/onboarding`       | Buyer/seller onboarding wizard                 |
| `/api/auth/*`       | Better Auth endpoints (GET/POST)               |
| any other path      | Custom 404 page                                |

## Database

Schemas live in `src/db/schema/` and are re-exported from `index.ts`, which `drizzle.config.ts` points Drizzle Kit at.

Current tables:

- **Better Auth** (`auth.ts`): `user` (with `role`, ban fields from the admin plugin), `session`, `account`, `verification`.
- **`categories`**: `id`, `name`, unique `slug`, `description`, `is_active`, `sort_order`, timestamps.

### Adding a new table

1. Create `src/db/schema/<name>.ts` defining the table with Drizzle's `pgTable`.
2. Export it from `src/db/schema/index.ts`.
3. Run `bun run db:generate`, then `bun run db:push` (or `db:migrate`).

## Styling

Tailwind CSS v4 is configured in `src/styles/app.css` via the `@theme` block (custom colors, Manrope/Urbanist fonts, shadows) — there is no `tailwind.config` file. Component variants use `class-variance-authority` via the shadcn/ui setup (`components.json`).

## Known limitations

- **Placeholder catalog data** — hero slides (via `getHeroSlides` in `src/lib/hero-slides.ts`), seller picks, new arrivals, and browse categories use hardcoded housewares-themed Pexels images/copy in the component files. There are no products/orders tables yet, and the `/categories/*` links do not have pages yet.
- **Email auth not wired** — the "Continue with email" button on the auth page is a no-op; only Google sign-in works. `src/components/auth/email-modal.tsx` is empty.
- **Onboarding not persisted** — submitting the wizard logs the payload to the console and redirects home; there is no backend table or server function for it yet.
- **Route protection not attached** — `authMiddleware` in `src/middleware.ts` is defined but no route uses it yet, so `/onboarding` is publicly accessible.
- **No tests yet** — Vitest and Testing Library are installed, but there are no test files.
- `src/server/admin.ts` is empty (reserved for future admin server functions).

## License

Private project (`"private": true` in `package.json`); no license file is present.
