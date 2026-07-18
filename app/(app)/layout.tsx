import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { AppSidebar } from "@/app/components/app-sidebar";
import { isClerkConfigured } from "@/env";

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  if (isClerkConfigured) {
    const { userId } = await auth();

    if (!userId) {
      redirect("/sign-in");
    }
  }

  return (
    <div className="bg-background text-foreground min-h-screen pl-20">
      <AppSidebar />
      <header className="border-border/70 bg-background sticky top-0 z-20 flex min-h-16 items-center justify-between gap-4 border-b px-4 sm:px-8">
        <span className="text-muted-foreground text-xs font-semibold tracking-[0.14em] uppercase">
          Baseline Web App
        </span>
        <UserButton
          showName
          userProfileMode="modal"
          appearance={{
            elements: {
              userButtonBox: "text-foreground",
              userButtonOuterIdentifier: "text-muted-foreground",
            },
          }}
        />
      </header>
      <main className="mx-auto w-full max-w-300 min-w-0 px-4 py-8 pb-16 sm:px-8 sm:py-10">
        {children}
      </main>
    </div>
  );
}
