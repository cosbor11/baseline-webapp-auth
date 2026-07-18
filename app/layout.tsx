import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

import { AuthenticationConfigurationError } from "@/app/components/authentication-configuration-error";
import { Toaster } from "@/components/ui/sonner";
import { env, isClerkConfigured } from "@/env";

import AppProviders from "./providers";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Baseline Web App",
    template: "%s · Baseline Web App",
  },
  description: "A clean Next.js application skeleton.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b0c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = (
    <>
      <AppProviders>{children}</AppProviders>
      <Toaster
        position="top-center"
        expand={false}
        visibleToasts={4}
        gap={8}
        richColors
      />
    </>
  );

  return (
    <html lang="en">
      <body className={`${plexSans.variable} ${plexMono.variable}`}>
        {isClerkConfigured && env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? (
          <ClerkProvider
            publishableKey={env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
            signInUrl="/sign-in"
            signUpUrl="/sign-up"
            signInFallbackRedirectUrl="/"
            signUpFallbackRedirectUrl="/"
            appearance={{
              variables: {
                colorBackground: "var(--card)",
                colorBorder: "var(--border)",
                colorForeground: "var(--foreground)",
                colorInput: "var(--background)",
                colorInputForeground: "var(--foreground)",
                colorMuted: "var(--muted)",
                colorMutedForeground: "var(--muted-foreground)",
                colorNeutral: "var(--muted-foreground)",
                colorPrimary: "var(--primary)",
                fontFamily: "var(--font-plex-sans)",
              },
            }}
          >
            {content}
          </ClerkProvider>
        ) : (
          <AuthenticationConfigurationError />
        )}
      </body>
    </html>
  );
}
