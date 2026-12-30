# 0002 — Versions épinglées

**Contexte.** Expo impose ses versions, et NativeWind 5 est encore en release candidate.

**Décision.**

- `react` et `react-dom` 19.3.0 exacts : version d'Expo SDK 58, partagée avec le web.
- TypeScript 6.0 : version attendue par Expo SDK 58 (`next-starter` est en 5.9).
- `nativewind` 5.0.0-rc.2 avec `react-native-css` 4.0.0-rc.1, la version qu'il demande.
- `lightningcss` 1.30.1 : avec la 1.33, le bundle mobile échoue (`failed to deserialize … Specifier`).
- `linker = "hoisted"` pour Bun : Metro résout mieux les paquets.

**Conséquences.** Monter ces versions ensemble, puis vérifier avec `bunx expo install --check` et un
`bunx expo export`. L'override `lightningcss` est à retirer quand le bundle passe sans lui.
