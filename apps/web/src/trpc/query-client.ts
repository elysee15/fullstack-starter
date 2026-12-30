import { defaultShouldDehydrateQuery, QueryClient } from "@tanstack/react-query";
import { TRPCClientError } from "@trpc/client";
import superjson from "superjson";

const isClientError = (error: unknown) =>
  error instanceof TRPCClientError && error.data?.httpStatus >= 400 && error.data?.httpStatus < 500;

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Above 0 so the client does not refetch right after server rendering.
        staleTime: 30_000,
        retry: (failureCount, error) => !isClientError(error) && failureCount < 3,
      },
      dehydrate: {
        serializeData: superjson.serialize,
        // Pending queries are streamed to the client.
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) || query.state.status === "pending",
      },
      hydrate: { deserializeData: superjson.deserialize },
    },
  });
}
