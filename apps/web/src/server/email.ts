import "server-only";
import type { AuthEmail } from "@starter/auth";
import { env } from "@/env";
import { logger } from "@/lib/logger";

export async function sendEmail({ kind, to, url }: AuthEmail): Promise<void> {
  // The link signs the user in or resets a password: never log it outside development.
  if (env.NODE_ENV !== "development") {
    throw new Error("No email provider configured: implement apps/web/src/server/email.ts");
  }
  logger.warn(`[dev email] ${kind}`, { to, url });
}
