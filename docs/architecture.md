# Architecture

```
apps/mobile ──HTTP──┐
                    ├─► apps/web (/api/trpc, /api/auth) ─► packages/api ─► packages/db ─► Postgres
navigateur ──HTTP───┘                                  └─► packages/auth ─┘
```

Next.js héberge l'API : un seul déploiement, et le web reste en même origine. L'app mobile n'importe
que le **type** du routeur tRPC, jamais le code serveur.

- **Packages sans build.** Ils exportent leur source TypeScript ; Next et Metro la compilent.
- **Session.** Cookie `httpOnly` sur le web. Sur mobile, `@better-auth/expo` garde le cookie dans
  SecureStore et `apps/mobile/src/lib/trpc.ts` le joint à chaque requête.
- **Lecture côté serveur.** Une page précharge une query par appel direct (`apps/web/src/trpc/server.tsx`),
  puis l'envoie au client en streaming.
- **Erreurs.** Une erreur inattendue est journalisée côté serveur ; le client reçoit un message neutre.
- **Configuration.** Aucune valeur n'est figée au build du web : une même image Docker sert tous les
  environnements. L'app mobile, elle, fige `EXPO_PUBLIC_API_URL` au build.

Les règles d'import sont vérifiées par Oxlint (`oxlint.config.ts`).
