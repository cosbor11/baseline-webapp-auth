import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextMiddleware } from "next/server";

import { env, isClerkConfigured } from "@/env";

const unconfiguredMiddleware: NextMiddleware = () => NextResponse.next();

const configuredMiddleware =
  isClerkConfigured &&
  env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
  env.CLERK_SECRET_KEY
    ? clerkMiddleware()
    : unconfiguredMiddleware;

export default configuredMiddleware;

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/:path*",
  ],
};
