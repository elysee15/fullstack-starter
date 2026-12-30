import { appRouter, createTRPCContext } from "@starter/api";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { logger, rootCause } from "@/lib/logger";
import { auth } from "@/server/auth";

// No CORS headers: the web app is same-origin and native apps do not need them.
const handler = (req: Request) =>
  fetchRequestHandler({
    endpoint: "/api/trpc",
    router: appRouter,
    req,
    createContext: () => createTRPCContext({ headers: req.headers, auth }),
    onError: ({ error, path }) => {
      if (error.code !== "INTERNAL_SERVER_ERROR") return;
      logger.error("trpc error", { path, error: rootCause(error) });
    },
  });

export { handler as GET, handler as POST };
