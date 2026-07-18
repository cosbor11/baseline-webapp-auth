import { KeyRound } from "lucide-react";

export function AuthenticationConfigurationError() {
  return (
    <main className="bg-background text-foreground flex min-h-screen items-center justify-center px-6 py-12">
      <section
        className="border-border bg-card w-full max-w-lg rounded-lg border p-6 sm:p-8"
        aria-labelledby="authentication-configuration-title"
      >
        <div className="bg-muted text-muted-foreground ring-border flex size-11 items-center justify-center rounded-lg ring-1 ring-inset">
          <KeyRound className="size-5" aria-hidden="true" />
        </div>
        <p className="text-primary mt-6 font-mono text-xs font-medium tracking-wide uppercase">
          Setup required
        </p>
        <h1
          id="authentication-configuration-title"
          className="mt-2 text-2xl font-semibold tracking-[-0.02em]"
        >
          Authentication is not configured
        </h1>
        <p className="text-muted-foreground mt-3 text-sm leading-6">
          Add the Clerk API keys and middleware encryption key to your local
          environment, then restart the development server. Protected
          application content stays unavailable until the configuration is
          complete.
        </p>
        <dl className="border-border bg-background mt-6 space-y-3 rounded-md border p-4 font-mono text-xs">
          <div>
            <dt className="text-muted-foreground">Publishable key</dt>
            <dd className="mt-1 break-all">
              NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Secret key</dt>
            <dd className="mt-1 break-all">CLERK_SECRET_KEY</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Encryption key</dt>
            <dd className="mt-1 break-all">CLERK_ENCRYPTION_KEY</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
