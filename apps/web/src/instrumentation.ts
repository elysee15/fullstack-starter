// Validates the environment at startup: the standalone server does not run next.config.ts.
export async function register() {
  await import("./env");
}
