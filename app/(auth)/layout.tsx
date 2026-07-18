import { ShieldCheck } from "lucide-react";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="bg-background text-foreground grid min-h-screen lg:grid-cols-[minmax(0,1fr)_minmax(28rem,0.8fr)]">
      <section className="border-border hidden border-r p-10 lg:flex lg:flex-col">
        <div className="flex items-center gap-3">
          <span className="bg-primary/12 text-primary ring-primary/20 flex size-10 items-center justify-center rounded-lg font-mono text-xs font-semibold ring-1 ring-inset">
            AS
          </span>
          <span className="text-sm font-semibold">Baseline Web App</span>
        </div>

        <div className="my-auto max-w-lg">
          <ShieldCheck
            className="text-primary mb-6 size-8"
            aria-hidden="true"
          />
          <h1 className="text-3xl font-semibold tracking-[-0.03em]">
            A secure place to manage your work.
          </h1>
          <p className="text-muted-foreground mt-4 max-w-md text-sm leading-6">
            Sign in with your preferred account or create a new one to access
            the application.
          </p>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-center gap-3 lg:hidden">
            <span className="bg-primary/12 text-primary ring-primary/20 flex size-10 items-center justify-center rounded-lg font-mono text-xs font-semibold ring-1 ring-inset">
              AS
            </span>
            <span className="text-sm font-semibold">Baseline Web App</span>
          </div>
          {children}
        </div>
      </section>
    </main>
  );
}
