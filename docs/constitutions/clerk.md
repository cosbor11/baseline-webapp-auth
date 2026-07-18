# Clerk Constitution

## Use Clerk for

- User registration, sign-in, sign-out, and session management
- Social authentication configured for the Clerk application
- Server-enforced authentication boundaries
- Account profile and security management

## Runtime boundary

- Use the installed `@clerk/nextjs` v7 SDK with Next.js 15 App Router.
- Keep Next.js 15 and its Edge `middleware.ts` convention until OpenNext
  supports Next.js Node middleware. Next.js 16's `proxy.ts` convention is not
  applicable to this runtime boundary.
- Import browser components from `@clerk/nextjs` and server authentication APIs
  from `@clerk/nextjs/server`.

## Required patterns

- Wrap the application in `ClerkProvider` at the root layout.
- Run `clerkMiddleware` in root `middleware.ts` to attach Clerk authentication
  state. Protect private resources with server-side `await auth()` checks in
  their owning layout, page, handler, or function; middleware attachment alone
  does not authorize access. Never rely on client-rendered auth state for
  authorization.
- Keep `/sign-in` and `/sign-up` as public catch-all App Router routes so Clerk
  can complete multi-step and social-provider callbacks.
- Keep `/api/health` public for local and deployment health checks.
- Keep the middleware matcher entry `'/__clerk/:path*'` after the API/TRPC
  matcher so Clerk's frontend auto-proxy path remains reachable.
- Configure `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, and
  `CLERK_ENCRYPTION_KEY` together. The encryption key must contain at least 32
  characters; generate the recommended 32-byte pseudorandom value with
  `openssl rand --hex 32`. If any value is absent, fail closed and do not render
  protected content.
- Let single-tenant `clerkMiddleware()` read static keys from the environment.
  Only pass Clerk keys as request-time middleware options for a genuine dynamic
  or multi-tenant requirement; those dynamic keys require the encryption key.
- Use Clerk's prebuilt `SignIn`, `SignUp`, and `UserButton` components unless a
  product requirement needs a custom flow.
- Keep account profile and security management in the `UserButton` profile
  modal unless a dedicated account route becomes a product requirement.
- Configure enabled social providers in the Clerk Dashboard. The prebuilt auth
  components must reflect that server-owned instance configuration.
- Use the project theme tokens through Clerk's `appearance` API.
- Remove the built-in “Secured by Clerk” badge only through **Clerk Dashboard →
  Settings → Branding**. Do not confuse provider-owned branding with
  application copy. Branding removal is free in development and requires an
  eligible Clerk plan in production.
- Test signed-out redirects and the keyless fail-closed state without live user
  accounts. Run authenticated shell tests only with an explicit Playwright
  storage state.

## Prohibited patterns

- Treating `useAuth`, `useUser`, or other browser state as authorization
- Exposing `CLERK_SECRET_KEY` or `CLERK_ENCRYPTION_KEY` to Client Components or
  public variables
- Building separate password or OAuth credential handling in application code
- Adding authentication bypasses for tests or local development
- Hard-coding social providers that are not enabled for the Clerk instance
- Hiding Clerk branding with application CSS or unstable internal selectors
- Committing keys, cookies, storage state, or test-user credentials

## Authoritative references

- [Next.js quickstart](https://clerk.com/docs/nextjs/getting-started/quickstart)
- [Next.js SDK](https://clerk.com/docs/reference/nextjs/overview)
- [Social connections](https://clerk.com/docs/guides/configure/auth-strategies/social-connections/overview)
- [Environment variables](https://clerk.com/docs/guides/development/clerk-environment-variables)
- [Component branding](https://clerk.com/docs/reference/components/overview#secured-by-clerk-branding)
- [Playwright testing](https://clerk.com/docs/guides/development/testing/playwright/overview)
