import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata = {
  title: "Sign in",
  description: "Sign in to Baseline Web App.",
} satisfies Metadata;

export default function SignInPage() {
  return (
    <SignIn
      path="/sign-in"
      routing="path"
      signUpUrl="/sign-up"
      fallbackRedirectUrl="/"
      appearance={{
        elements: {
          rootBox: "w-full",
          cardBox: "w-full shadow-none",
          card: "w-full shadow-none",
        },
      }}
    />
  );
}
