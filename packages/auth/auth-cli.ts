// Read only by `bun run auth:generate`, to derive packages/db/src/auth-schema.ts. Never import it.
import { initAuth } from "./src/index";

export const auth = initAuth({
  baseUrl: "http://localhost:3000",
  secret: "schema-generation-only-not-a-secret",
  sendEmail: async () => {},
});
