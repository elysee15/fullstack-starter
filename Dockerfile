# syntax=docker/dockerfile:1

FROM node:26-slim AS base
COPY --from=oven/bun:1.4.4 /usr/local/bin/bun /usr/local/bin/bun
ENV NEXT_TELEMETRY_DISABLED=1 TURBO_TELEMETRY_DISABLED=1
WORKDIR /app

# Keeps only the web app and the packages it uses: no Expo in the image.
FROM base AS prune
COPY . .
RUN bun x turbo@2.11.18 prune @starter/web --docker

FROM base AS build
COPY --from=prune /app/out/json/ ./
RUN bun install --frozen-lockfile --ignore-scripts
COPY --from=prune /app/out/full/ ./
COPY tsconfig.base.json ./
# No environment value is inlined: the same image runs in every environment.
RUN mkdir -p apps/web/public && SKIP_ENV_VALIDATION=1 bun run build

FROM base AS runner
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build --chown=node:node /app/apps/web/.next/standalone ./
COPY --from=build --chown=node:node /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=build --chown=node:node /app/apps/web/public ./apps/web/public
USER node
EXPOSE 3000
CMD ["node", "apps/web/server.js"]
