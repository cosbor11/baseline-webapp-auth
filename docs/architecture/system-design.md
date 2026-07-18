# System Design

## Purpose

This repository is a Next.js application skeleton for building a focused
desktop web application. It preserves routing, a shared navigation shell, a
dark design system, reusable UI primitives, client data-management libraries,
and representative pages without defining a product domain.

## Runtime

- Next.js 15 App Router on the standard Node.js runtime
- React Server Components by default
- Client Components only for browser state, event handling, or interactive
  library integrations
- `localhost`-only local development through `npm run dev`, matching the host
  Next.js uses for internal middleware rewrites
- Cloudflare Workers deployment through the OpenNext adapter
- Production-like local preview in the Workers `workerd` runtime through
  `npm run preview`

The application continues to use the standard Next.js Node.js runtime model;
OpenNext adapts its production output to the Node.js-compatible Workers runtime.
Cloudflare Pages is not a deployment target because it supports Next.js only as
a static export, while this application includes server routes.

Clerk is the external authentication and session provider. The application has
no database, streams, or other privileged integrations.

## Route map

- `app/(app)/layout.tsx` owns the persistent application shell.
- `app/(auth)/layout.tsx` owns the standalone authentication shell.
- `app/(auth)/sign-in/[[...sign-in]]/page.tsx` serves `/sign-in` and its
  multi-step Clerk flow.
- `app/(auth)/sign-up/[[...sign-up]]/page.tsx` serves `/sign-up` and its
  registration flow.
- `app/(app)/page.tsx` serves `/`, combining the overview, design-system
  reference, and UI kitchen sink.
- `app/(app)/projects/page.tsx` serves `/projects`.
- `app/(app)/settings/page.tsx` serves `/settings`.
- `app/api/health/route.ts` serves `/api/health`.

The `(app)` route group does not appear in URLs. It groups pages that share the
sidebar and application header. Clerk middleware protects this group and other
non-public routes. The `(auth)` group does not appear in URLs and keeps sign-in
and sign-up outside the application shell. `/api/health` remains public.

## Ownership boundaries

- `app/` owns routes, layouts, application providers, and route-specific UI.
- `app/(app)/_components/` owns Overview-only sections
  (`FoundationsSection`, `ControlsSection`, `PatternsSection`).
- `app/components/` owns shell components shared across routes (`AppSidebar`,
  `PageHeader`).
- `components/ui/` owns project-controlled shadcn/Radix primitives and contains
  no application behavior.
- `lib/` owns framework-independent utilities and future domain modules.
- `docs/architecture/` records system and frontend decisions.
- `docs/constitutions/` defines implementation rules by library.

## State and data flow

Server Components own initial rendering. TanStack Query is available through
the root provider for future remote server state. Form state belongs in React
Hook Form, runtime validation belongs in Zod, and URL-relevant state belongs in
nuqs-backed search parameters. Zustand is retained for future shared,
client-owned state but no store should be introduced until a concrete
cross-route requirement exists.

Clerk owns authentication state. `middleware.ts` attaches Clerk request state,
and the `(app)` server layout enforces signed-in access with `auth()` before
rendering the private shell. `ClerkProvider` exposes the current session to Clerk
UI. `CLERK_ENCRYPTION_KEY` is retained as a required deployment secret for
encrypted middleware key propagation if request-time Clerk options are added.
The current single-tenant middleware reads its static keys directly from the
environment. When any required Clerk value is missing, the root layout fails
closed with setup instructions instead of rendering protected content. Social
providers are enabled and configured in the Clerk Dashboard, then appear
automatically in the prebuilt sign-in and sign-up components.

The application stays on the latest Next.js 15 release while OpenNext lacks Node
middleware support. This keeps Clerk's supported Edge `middleware.ts` request
handling, local webpack development, and the Cloudflare build on one compatible
runtime boundary. Application routes remain on the standard Next.js Node.js
runtime.

## Agent and contribution surface

- `AGENTS.md` defines the required agent workflow, Overview component contract,
  and definition of done.
- `docs/constitutions/` holds per-library implementation rules.
- `docs/recipes/` holds feature scaffolds for common page shapes.
- `.cursor/rules/` provides path-scoped Cursor rules that point at those docs.
- `CONTRIBUTING.md` and the pull request template enforce Conventional Commits
  and the same checklist.

## Validation

`npm run check` runs ESLint, strict TypeScript, Prettier verification, Knip
dead-code analysis, Vitest unit tests, an OpenNext production build, and a
Wrangler deployment dry run.
Playwright exercises the public authentication boundary, the keyless fail-closed
state, and—when `CLERK_E2E_STORAGE_STATE` points to an authenticated browser
state—the application shell and representative client
interactions through `npm run test:e2e`; axe fails the suite on serious or
critical violations across `/`, `/projects`, `/settings`, and opened overlay
states in desktop and mobile Chromium. `npm run check:all` is the complete local
quality gate. GitHub Actions runs `check`, e2e, and an advisory `npm audit`, uses
read-only repository permissions, and retains failed Playwright diagnostics.
Dependabot keeps npm and Actions dependencies current. Husky runs lint-staged
(Prettier) on commit.

The `(app)` segment provides `loading.tsx` and `error.tsx`. Root `error.tsx`
and `global-error.tsx` cover failures outside the shell. `next.config.ts` sets
baseline security headers (`X-Content-Type-Options`, `X-Frame-Options`,
`Referrer-Policy`, `Permissions-Policy`).

## Non-goals

- Additional hosting providers or static-export variants
- Product-domain models or workflows
- Placeholder external integrations
- Background schedulers or persistent client runtimes without a feature need
