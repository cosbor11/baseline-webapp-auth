# Baseline Web App

A clean, local-first Next.js application skeleton with a compact sidebar, dark design system, reusable UI primitives, and representative routes.

## Stack

- Next.js 15 App Router, React, and strict TypeScript
- Clerk authentication with email/password and Dashboard-configured social
  providers
- Tailwind CSS with source-owned shadcn/ui components
- Radix UI primitives and Lucide icons
- TanStack Query and TanStack Table
- React Hook Form with Zod validation
- nuqs for URL-backed state, sonner for toasts, date-fns for dates
- Typed environment variables via t3-env (`env.ts`)
- Prettier (Tailwind class sorting), knip dead-code analysis, Vitest, Playwright
  and axe accessibility checks

## Local development

Requires Node.js 22+ (`.nvmrc`).

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The development server binds to `localhost` and is not exposed to the local
network. In VS Code, run **App: Run development server** for ordinary work and
reserve **App: Debug server (Webpack)** for intentional breakpoint sessions.
Next.js 15 uses Webpack for both launchers; the debug launcher additionally
enables the Node.js inspector.

## Authentication

Clerk owns registration, sign-in, social login, sessions, sign-out, and account
profile management. `/sign-in` and `/sign-up` are public catch-all routes for
Clerk's multi-step flows. The `(app)` server layout protects the application
routes with `await auth()`, while `/api/health` remains public.

Copy `.env.example` to `.env.local`, then configure all three values:

| Variable                            | Purpose                                                  |
| ----------------------------------- | -------------------------------------------------------- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Browser-safe application key from Clerk API keys         |
| `CLERK_SECRET_KEY`                  | Server-only application key from Clerk API keys          |
| `CLERK_ENCRYPTION_KEY`              | Local/deployment secret generated with the command below |

```bash
openssl rand --hex 32
```

Never commit `.env.local`, Clerk keys, authenticated cookies, or Playwright
storage-state files. Missing or incomplete Clerk configuration fails closed and
renders setup guidance instead of protected content.

Enable Google, GitHub, Microsoft, or other providers under **Clerk Dashboard →
SSO connections**. Clerk's prebuilt sign-in and registration components reflect
the providers enabled for that instance. Development instances can use Clerk's
shared OAuth credentials; production instances require provider credentials.

The application header opens Clerk's account profile and security modal through
`UserButton`. To remove Clerk's built-in badge, enable **Settings → Branding →
Remove “Secured by Clerk” branding** in the Clerk Dashboard. Clerk permits this
freely for development instances but requires an eligible paid plan in
production.

## Routes

- `/` — overview, design-system reference, and UI kitchen sink
- `/sign-in` — Clerk sign-in and social login flow
- `/sign-up` — Clerk registration and social signup flow
- `/projects` — generic collection empty state
- `/settings` — settings shell
- `/api/health` — basic health response

## Agent guidance

- `AGENTS.md` — workflow, Overview contract, definition of done
- `docs/constitutions/` — library rules (indexed in `docs/constitutions/index.md`)
- `docs/recipes/` — feature scaffolds for common page shapes
- `CONTRIBUTING.md` — Conventional Commits and PR expectations
- `.cursor/rules/` — path-scoped Cursor rules

## Validation

```bash
npm run check     # lint, typecheck, format, dead code, unit tests, build
npm run check:all # check plus Playwright across desktop and mobile Chromium
npm run test      # Vitest unit tests for lib/
npm run test:e2e  # Playwright end-to-end tests
```

Without Clerk keys, browser tests verify the fail-closed setup screen. With
keys, they verify the signed-out auth routes. To exercise the protected shell,
set `CLERK_E2E_STORAGE_STATE` to a Playwright storage-state file for an
authenticated development user.

CI runs `npm run check`, Playwright e2e (axe serious/critical gates), and an
advisory `npm audit`. Failed browser runs retain their report, traces, and
screenshots as CI artifacts. Dependabot opens weekly dependency PRs. Pre-commit
formats staged files with husky + lint-staged.

Production validation builds the OpenNext Worker and performs a Wrangler
deployment dry run.

## Cloudflare deployment

This full-stack application deploys to Cloudflare Workers through the OpenNext
adapter. Cloudflare Pages supports Next.js as a static export only, so Pages is
not a compatible target while server routes such as `/api/health` remain part of
the application.

```bash
npm run preview # build and run locally in workerd
npm run deploy  # build and deploy to Cloudflare Workers
```

The Worker configuration lives in `wrangler.jsonc`. Before the first deploy,
authenticate Wrangler with `npx wrangler login`, or provide Cloudflare API
credentials through the deployment environment. Add future build-time values
and secrets to the Cloudflare Workers build configuration as well as to the
deployed Worker.
