# Recipe: add a translation

1. Add the key to `packages/i18n/messages/fr.json`, then `packages/i18n/messages/en.json`. Namespace = feature, camelCase keys.
2. Web: `useTranslations("<namespace>")` from `next-intl`. Mobile: the same hook from `use-intl`.
3. `bun run i18n:check` reports missing and unused keys.

A new locale goes in `packages/i18n/src/index.ts` and `packages/i18n/src/messages.ts`.
