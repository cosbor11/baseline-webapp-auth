import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata = {
  title: "Create account",
  description: "Create a Baseline Web App account.",
} satisfies Metadata;

export default function SignUpPage() {
  return (
    <SignUp
      path="/sign-up"
      routing="path"
      signInUrl="/sign-in"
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
