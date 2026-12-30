import type { AppRouter } from "@starter/api";
import { QueryClient } from "@tanstack/react-query";
import { createTRPCClient, httpBatchLink } from "@trpc/client";
import { createTRPCOptionsProxy } from "@trpc/tanstack-react-query";
import superjson from "superjson";
import { API_URL } from "./api-url";
import { authClient } from "./auth-client";

export const queryClient = new QueryClient();

export const trpc = createTRPCOptionsProxy<AppRouter>({
  client: createTRPCClient({
    links: [
      httpBatchLink({
        transformer: superjson,
        url: `${API_URL}/api/trpc`,
        headers: async () => ({ Cookie: await authClient.getCookie() }),
        // The session cookie comes from SecureStore, not from the native cookie jar.
        fetch: (url, options) => fetch(url, { ...options, credentials: "omit" }),
      }),
    ],
  }),
  queryClient,
});
