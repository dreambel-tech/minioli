# Minioli — Forme ton mot

Petit jeu de lettres pour enfants : on touche les lettres (accents compris), on
forme un mot et on l'écoute. Tout se passe dans le navigateur (synthèse vocale
`speechSynthesis`), sans base de données ni serveur.

En ligne : https://minioli.dreambel.tech

## Développement

Node.js `>=22.13.0`.

```bash
npm install
npm run dev       # serveur de développement vinext
npm test          # build, puis vérifie la page exportée
npm run lint
```

## Hébergement

- `npm run build` fait un export statique (`output: "export"` dans
  `next.config.ts`) dans `dist/client`.
- Cloudflare sert ce dossier tel quel : Worker `minioli`, « assets only », sans
  code, configuré dans `cloudflare/wrangler.jsonc` (compte Dreambel.tech,
  domaine personnalisé `minioli.dreambel.tech`, pas de `workers.dev`). La config
  n'est pas à la racine car vinext refuse alors un build sans le plugin
  Cloudflare, inutile ici.
- `public/_headers` met en cache longue durée les fichiers hachés de `/assets/`.

```bash
npm run preview   # build puis wrangler dev, sur http://localhost:8787
npm run deploy    # build puis déploiement (wrangler login sur le compte Dreambel.tech)
```

## Mesure d'audience

Cloudflare Web Analytics, site `minioli.dreambel.tech` (snippet JS dans
`app/layout.tsx`, sans cookie). Visites et pages vues : tableau de bord
Cloudflare, Analytics, Web analytics.

Le site de zone `dreambel.tech` (injection automatique) exclut les visiteurs de
l'UE ; il ne compte donc pas Minioli pour un public français, d'où ce site dédié.
