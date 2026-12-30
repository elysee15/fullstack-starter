import type { ExpoConfig } from "expo/config";

const config: ExpoConfig = {
  name: "Fullstack Starter",
  slug: "fullstack-starter",
  // Also trusted by Better Auth: MOBILE_SCHEME in packages/auth/src/index.ts.
  scheme: "starter",
  version: "0.1.0",
  orientation: "portrait",
  userInterfaceStyle: "automatic",
  ios: { bundleIdentifier: "com.example.starter", supportsTablet: true },
  android: { package: "com.example.starter" },
  experiments: { typedRoutes: true, reactCompiler: true },
  plugins: [
    "expo-router",
    "expo-localization",
    "expo-secure-store",
    "expo-status-bar",
    "expo-web-browser",
  ],
};

export default config;
