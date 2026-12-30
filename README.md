# fullstack-starter

Monorepo starter for a web app, a mobile app and their API. Built from
[next-starter](https://github.com/elysee15/next-starter) and
[create-t3-turbo](https://github.com/t3-oss/create-t3-turbo).

| Area    | Choice                                                                      |
| ------- | --------------------------------------------------------------------------- |
| Web     | Next.js 16, React 19, Tailwind CSS 4, shadcn/ui, strict CSP                 |
| Mobile  | Expo SDK 58, Expo Router, NativeWind 5 (release candidate)                  |
| API     | tRPC 11 and TanStack Query, hosted by Next.js                               |
| Auth    | Better Auth, email + password                                               |
| Data    | Postgres, Drizzle ORM, versioned SQL migrations                             |
| i18n    | French (source) and English, shared by both apps                            |
| Tooling | Bun, Turborepo, TypeScript 6, Oxlint, oxfmt, hk, commitlint, GitHub Actions |

It is bare on purpose: one `health` procedure proves the wiring. There are no auth screens, no demo feature and no tests.

## Getting started

Requires Node 26, Bun 1.4, Docker, and [hk](https://hk.jdx.dev) for git hooks (`brew install hk`).

```sh
bun install
cp .env.example .env     # then set POSTGRES_PASSWORD and AUTH_SECRET, as explained in the file
bun run db:up            # local Postgres
bun run db:migrate
bun dev                  # web on http://localhost:3000, and Expo
```

Port 5432 already taken? Change `POSTGRES_PORT` in `.env`.

In development the mobile app calls port 3000 of the machine running Metro. For any other build, set
`EXPO_PUBLIC_API_URL`.

## Starting a project from it

1. Replace `@starter/` with your scope, and `fullstack-starter` / `Fullstack Starter` with your name.
2. Change the mobile `scheme` in `apps/mobile/app.config.ts`, `apps/mobile/src/lib/auth-client.ts` and
   `packages/auth/src/index.ts`, and the `com.example.starter` identifiers.
3. Implement `apps/web/src/server/email.ts`. **Until then nobody can sign up in production**: in development, the
   links are written to the console.

## Deployment

```sh
docker build -t fullstack-starter .
docker run -p 3000:3000 -e DATABASE_URL=… -e AUTH_SECRET=… -e APP_URL=https://app.example.com fullstack-starter
```

No value is inlined, so one image serves every environment. Run `bun run db:migrate` before each release.

Working rules: [AGENTS.md](AGENTS.md). Reasoning: [docs/architecture.md](docs/architecture.md) and
[docs/decisions/](docs/decisions/).

## License

[MIT](LICENSE). Parts are adapted from create-t3-turbo, also MIT: keep both copyright lines.
