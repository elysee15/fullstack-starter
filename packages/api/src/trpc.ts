import type { Auth } from "@starter/auth";
import { db } from "@starter/db/client";
import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { z } from "zod";

export async function createTRPCContext({ headers, auth }: { headers: Headers; auth: Auth }) {
  return { db, session: await auth.api.getSession({ headers }) };
}

const t = initTRPC.context<typeof createTRPCContext>().create({
  transformer: superjson,
  errorFormatter: ({ shape, error }) => ({
    ...shape,
    // Unexpected errors can carry SQL or parameters: the server logs them, the client never sees them.
    message: error.code === "INTERNAL_SERVER_ERROR" ? "Internal server error" : shape.message,
    data: {
      ...shape.data,
      zodError: error.cause instanceof z.ZodError ? z.flattenError(error.cause) : null,
    },
  }),
});

export const createTRPCRouter = t.router;

export const publicProcedure = t.procedure;

/** Requires a signed-in user: `ctx.session` is non-null. */
export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.session) throw new TRPCError({ code: "UNAUTHORIZED" });
  return next({ ctx: { session: ctx.session } });
});
