import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    CLERK_ENCRYPTION_KEY: z.string().min(32).optional(),
    CLERK_SECRET_KEY: z.string().min(1).optional(),
    NODE_ENV: z.enum(["development", "test", "production"]),
  },
  client: {
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z.string().min(1).optional(),
  },
  runtimeEnv: {
    CLERK_ENCRYPTION_KEY: process.env.CLERK_ENCRYPTION_KEY,
    CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY,
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY:
      process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
    NODE_ENV: process.env.NODE_ENV,
  },
});

export const isClerkConfigured = Boolean(
  env.CLERK_ENCRYPTION_KEY &&
  env.CLERK_SECRET_KEY &&
  env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
);
