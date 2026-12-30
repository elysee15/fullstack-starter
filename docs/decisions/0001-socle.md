# 0001 — Socle du starter fullstack

**Contexte.** `next-starter` couvre les apps qui consomment une API externe et renvoie le fullstack à
un monorepo séparé (son ADR 0001). `create-t3-turbo` fournit la structure de départ.

**Décision.**

- Next.js + Expo : le partage entre web et mobile justifie le coût du monorepo. Pas de TanStack Start.
- API tRPC et Better Auth dans Next.js, sans serveur séparé.
- Postgres standard via `pg` : aucun lien avec un hébergeur. Migrations SQL versionnées, pas de `push`.
- Better Auth en e-mail + mot de passe, e-mail vérifié obligatoire.
- NativeWind sur mobile, avec les tokens de `packages/ui/src/theme.css`.
- Traductions fr/en partagées : `next-intl` sur le web, `use-intl` sur mobile.
- Socle nu : une procédure `health`, ni écran d'auth, ni démo, ni tests.
- Repris de `next-starter` : Bun, Oxlint, oxfmt, hk, CSP avec nonce, frontières entre features.

**Conséquences.**

- **Aucun fournisseur d'e-mail** : en production l'inscription n'aboutit pas tant que
  `apps/web/src/server/email.ts` n'est pas implémenté.
- La limitation de débit de Better Auth est en mémoire, donc par instance : la passer en base au-delà
  d'une instance.
- Changer de `scheme` mobile se fait à trois endroits : `app.config.ts`, `auth-client.ts`, `packages/auth`.
- Non repris : dates, formulaires, toasts, index du code partagé. À ajouter au premier besoin.
