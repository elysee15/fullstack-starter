# AGENTS.md — fullstack-starter

Turborepo: Next.js 16 web app, which also hosts the API, and an Expo SDK 58 mobile app. Bun, strict TS.
Single source of agent instructions; the why: `docs/architecture.md`, `docs/decisions/`.

```
apps/web/        Next.js: pages, /api/trpc, /api/auth, src/server (auth, email), src/trpc
apps/mobile/     Expo Router: src/app (screens), src/lib (tRPC and auth clients)
packages/api/    tRPC routers
packages/auth/   Better Auth configuration (email + password)
packages/db/     Drizzle schema, client, SQL migrations
packages/i18n/   locales and messages, fr.json is the source
packages/ui/     theme.css (tokens for web and mobile), shadcn components (web only)
```

## Commands

- `bun dev` web + mobile · `bun dev:web` · `bun dev:mobile` · `bun run build`
- `bun run db:up` local Postgres · `bun run db:generate` · `bun run db:migrate` · `bun run db:studio`
- `bun run auth:generate` rewrites `packages/db/src/auth-schema.ts` after a Better Auth plugin change
- `bun run ui:add <component>` adds a shadcn component to `packages/ui`
- **`bun check`** format, lint, types, i18n, agent docs: run before handing back, plus `bun run build` for a web feature

## Rules

- One feature = one folder, `apps/<app>/src/features/<f>/` with `components/`, `hooks/`, `models/` (pure). A feature
  never imports another one. Code needed twice moves to the app's `components/`, `hooks/` or `lib/`, or to a package if
  both apps need it.
- Client code gets server data through tRPC only. It may `import type` from `@starter/api`, nothing else from the server.
  Oxlint enforces these boundaries (`oxlint.config.ts`).
- Every procedure validates its input with Zod. Use `protectedProcedure` unless the data is public, and filter by
  `ctx.session.user.id`: being signed in does not make a user the owner of a row.
- Visible text comes from `packages/i18n/messages/`, in both languages.
- Env: a new variable goes in `apps/web/src/env.ts`, `.env.example` and the `build` task of `turbo.json`.
  Only `EXPO_PUBLIC_*` reaches the mobile app, and it is public.
- Never log a token, a password or an email link outside development. No `dangerouslySetInnerHTML`.
- The CSP is strict (`apps/web/src/lib/csp.ts`): a third-party script needs an ADR.
- Never edit an applied migration: generate a new one.
- Never add or remove a dependency without an explicit human request and an ADR. Shared versions live in the root
  `catalog`; Expo packages follow `bunx expo install --check`.
- **English** for code, comments, commits and agent docs; **French** for `docs/architecture.md` and `docs/decisions/`.
- kebab-case files, named exports (except pages and layouts), Conventional Commits.

## Recipes

- new feature, from the table to both apps: `docs/agents/recipes/new-feature.md`
- translation: `docs/agents/recipes/add-translation.md`
