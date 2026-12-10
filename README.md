# La Terrasse de Lattes — site web

Astro 7 + Cloudflare Workers (adapter `@astrojs/cloudflare`).

## Commandes

| Commande          | Rôle                                              |
| ----------------- | ------------------------------------------------- |
| `npm install`     | Installe les dépendances                          |
| `npm run dev`     | Serveur de dev sur `localhost:4321`               |
| `npm run build`   | Build de production dans `dist/`                  |
| `npm run preview` | Prévisualise le build (runtime Cloudflare local)  |
| `npm run deploy`  | Build + déploiement sur Cloudflare (`wrangler`)   |

## Structure

```
src/
  assets/logo/   Logos SVG transparents (principal, typo, icône × ivoire, bleu profond, bleu côtier, bicolore)
  data/site.ts   Infos client (adresse, horaires, contact…) — TODO = à confirmer
  layouts/       BaseLayout (meta, polices, styles globaux)
  pages/         Routes du site
  styles/        global.css : tokens couleurs + typographies
scripts/
  ensure-astro-compiler.mjs
```

## Charte

- Couleurs : Bleu Profond `#073B55`, Bleu Côtier `#5D91A5`, Ivoire `#F6F2E9` (+ Sable `#D8C5A5`, Encre `#26343B` issus de la DA).
- Polices : Parisienne (accents) et Montserrat (le reste), auto-hébergées via Fontsource.
- Sources : dossier `../Branding`.

## Note Windows (Smart App Control)

Smart App Control peut bloquer le compilateur natif d'Astro (`.node` non signé).
`scripts/ensure-astro-compiler.mjs` installe alors la version WebAssembly officielle
(`@astrojs/compiler-binding-wasm32-wasi`). Le script tourne avant `install`, `dev` et `build`,
et ne fait rien sur les machines où le binaire natif se charge (Cloudflare, CI, macOS…).
