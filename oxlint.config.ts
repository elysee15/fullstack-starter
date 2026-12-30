// Architecture boundaries. Every violation is an error.
//
// Oxlint overrides REPLACE a rule's options instead of merging them: `no-restricted-imports` is
// configured once per group of files, and the groups never overlap.
import type { OxlintConfig } from "oxlint";

type Pattern = { regex: string; message: string; allowTypeImports?: boolean };

const FORBIDDEN_PACKAGES: Pattern[] = [
  { regex: "^(axios|dayjs|moment|luxon)(/|$)", message: "Use native fetch, tRPC and Intl." },
  { regex: "^zod/v4$", message: 'Import from "zod".' },
];

// Type imports stay allowed: that is how clients get AppRouter.
const NO_SERVER: Pattern[] = [
  {
    regex: "^@starter/(api|auth|db)(/|$)|^@/(server|trpc/server)(/|$)",
    message: "Server code never reaches a client bundle. Call it through tRPC.",
    allowTypeImports: true,
  },
];

const NO_FEATURES: Pattern[] = [
  { regex: "^@/features(/|$)", message: "Shared code never imports a feature." },
];

const ISOLATED_FEATURE: Pattern[] = [
  {
    regex: "^@/features(/|$)",
    message: "A feature never imports another one; use relative paths inside your own.",
  },
  // A feature has one level of folders, so ../../ always leaves it.
  { regex: "^(\\.\\./){2,}", message: "This import leaves the feature. Share the code instead." },
];

const PURE_MODELS: Pattern[] = [
  {
    regex: "^(react|react-dom|react-native|next|@trpc|@tanstack)(/|$)|^@/trpc(/|$)|^@/lib/trpc$",
    message: "models/ stays pure: no React, Next or data fetching.",
  },
  {
    regex: "^\\.\\./(hooks|components)(/|$)",
    message: "models/ never imports hooks or components.",
  },
];

const restrict = (...sets: Pattern[][]): ["error", { patterns: Pattern[] }] => [
  "error",
  { patterns: [...FORBIDDEN_PACKAGES, ...sets.flat()] },
];

const config: OxlintConfig = {
  plugins: ["typescript", "react", "unicorn", "oxc", "import", "node"],
  categories: { correctness: "error" },
  ignorePatterns: [
    "**/.next/**",
    "**/.expo/**",
    "**/next-env.d.ts",
    "packages/db/src/auth-schema.ts",
  ],
  rules: {
    "react/no-danger": "error",
    "no-restricted-imports": restrict(),
  },
  overrides: [
    {
      files: ["apps/*/src/features/**/*.{ts,tsx}"],
      excludeFiles: ["apps/*/src/features/*/models/**"],
      rules: { "no-restricted-imports": restrict(NO_SERVER, ISOLATED_FEATURE) },
    },
    {
      files: ["apps/*/src/features/*/models/**/*.{ts,tsx}"],
      rules: { "no-restricted-imports": restrict(NO_SERVER, ISOLATED_FEATURE, PURE_MODELS) },
    },
    {
      // Shared client code. Web routes, server/ and trpc/ may reach the server.
      files: [
        "apps/web/src/{components,hooks,lib}/**/*.{ts,tsx}",
        "apps/mobile/src/lib/**/*.{ts,tsx}",
      ],
      rules: { "no-restricted-imports": restrict(NO_SERVER, NO_FEATURES) },
    },
    {
      files: ["apps/mobile/src/app/**/*.{ts,tsx}", "packages/{ui,i18n}/src/**/*.{ts,tsx}"],
      rules: { "no-restricted-imports": restrict(NO_SERVER) },
    },
    {
      files: ["apps/*/src/**/*.{ts,tsx}", "packages/*/src/**/*.{ts,tsx}"],
      rules: { "no-console": "error" },
    },
    {
      files: ["apps/web/src/**/*.{ts,tsx}"],
      excludeFiles: ["apps/web/src/env.ts"],
      rules: { "node/no-process-env": "error" },
    },
    { files: ["apps/web/src/lib/logger.ts"], rules: { "no-console": "off" } },
  ],
};

export default config;
