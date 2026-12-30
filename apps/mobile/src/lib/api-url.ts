import Constants from "expo-constants";

function resolveApiUrl(): string {
  if (process.env.EXPO_PUBLIC_API_URL) return process.env.EXPO_PUBLIC_API_URL;
  // In development, the web app runs on the same machine as Metro.
  const host = Constants.expoConfig?.hostUri?.split(":")[0];
  if (!host) throw new Error("Set EXPO_PUBLIC_API_URL to the web app URL for this build.");
  return `http://${host}:3000`;
}

export const API_URL = resolveApiUrl();
