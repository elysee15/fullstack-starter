import type { Config } from "drizzle-kit";

export default {
  schema: "./src/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  // Only read by migrate and studio; generate works without a database.
  dbCredentials: { url: process.env.DATABASE_URL ?? "" },
} satisfies Config;
