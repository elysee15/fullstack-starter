import "server-only";
import { initAuth } from "@starter/auth";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { cache } from "react";
import { env } from "@/env";
import { logger, rootCause } from "@/lib/logger";
import { sendEmail } from "./email";

export const auth = initAuth({
  baseUrl: env.APP_URL,
  secret: env.AUTH_SECRET,
  sendEmail,
  onError: (error) => logger.error("auth error", { error: rootCause(error) }),
  extraPlugins: [nextCookies()],
});

export const getSession = cache(async () => auth.api.getSession({ headers: await headers() }));
