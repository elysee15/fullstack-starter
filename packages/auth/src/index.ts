import { expo } from "@better-auth/expo";
import { type BetterAuthPlugin, betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@starter/db/client";
import * as schema from "@starter/db/schema";

/** Must match `scheme` in apps/mobile/app.config.ts. */
const MOBILE_SCHEME = "starter";

export type AuthEmail = { kind: "verify-email" | "reset-password"; to: string; url: string };

type AuthOptions = {
  baseUrl: string;
  secret: string;
  sendEmail: (email: AuthEmail) => Promise<void>;
  onError?: (error: unknown) => void;
  extraPlugins?: BetterAuthPlugin[];
};

export function initAuth(options: AuthOptions) {
  return betterAuth({
    baseURL: options.baseUrl,
    secret: options.secret,
    database: drizzleAdapter(db, { provider: "pg", schema }),
    trustedOrigins: [
      `${MOBILE_SCHEME}://`,
      // Expo Go uses its own scheme.
      ...(process.env.NODE_ENV === "development" ? ["exp://"] : []),
    ],
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: ({ user, url }) =>
        options.sendEmail({ kind: "reset-password", to: user.email, url }),
    },
    emailVerification: {
      sendOnSignUp: true,
      sendVerificationEmail: ({ user, url }) =>
        options.sendEmail({ kind: "verify-email", to: user.email, url }),
    },
    onAPIError: { onError: options.onError },
    plugins: [expo(), ...(options.extraPlugins ?? [])],
  });
}

export type Auth = ReturnType<typeof initAuth>;
export type Session = Auth["$Infer"]["Session"];
