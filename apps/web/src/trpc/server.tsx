import "server-only";
import { appRouter, createTRPCContext } from "@starter/api";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { createTRPCOptionsProxy } from "@trpc/tanstack-react-query";
import { headers } from "next/headers";
import { cache, type ReactNode } from "react";
import { auth } from "@/server/auth";
import { createQueryClient } from "./query-client";

export const getQueryClient = cache(createQueryClient);

/** Calls procedures directly from Server Components, without an HTTP round trip. */
export const trpc = createTRPCOptionsProxy({
  router: appRouter,
  ctx: cache(async () => createTRPCContext({ headers: await headers(), auth })),
  queryClient: getQueryClient,
});

/** Passes queries prefetched on the server to the client components below it. */
export function HydrateClient({ children }: { children: ReactNode }) {
  return <HydrationBoundary state={dehydrate(getQueryClient())}>{children}</HydrationBoundary>;
}
