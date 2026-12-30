import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema";

// The pool connects on the first query. The web app validates DATABASE_URL at startup.
export const db = drizzle({
  connection: { connectionString: process.env.DATABASE_URL },
  schema,
});
