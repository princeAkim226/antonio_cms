# Antonio CMS

Dashboard de gestion du site public Antonio. Application **séparée** (autre origine, autre déploiement). Aucune session admin n’existe sur le site vitrine.

## Local

1. Copier `.env.example` vers `.env.local` et définir `AUTH_SECRET` + `APP_PASSWORD`.
2. `npm install` puis `npm run dev` → [http://localhost:3001](http://localhost:3001)
3. Connexion : `admin` / mot de passe de `APP_PASSWORD` (défaut local : `antonio`)

Le premier lancement crée les tables et injecte le contenu de démo (joueurs, staff, 2 articles de blog).

Le site public (`site-antonio`) doit pointer vers **la même base** :

```
DATABASE_URL=file:../antonio-cms/local.db
```

## Production (Netlify + Turso)

1. Créer une base Turso.
2. CMS : `DATABASE_URL` + `DATABASE_AUTH_TOKEN` (écriture), `AUTH_SECRET`, `APP_PASSWORD`, `PUBLIC_SITE_URL`, `REVALIDATE_SECRET`.
3. Site public : même `DATABASE_URL` avec un token **lecture seule** si possible, même `REVALIDATE_SECRET`.
4. Déployer les deux sites sur des domaines distincts (`www.` et `admin.`).

## Contenu géré

Blog, joueurs (académie / talents / contrats / free agents), staff, partenaires, galerie, summer camp, téléphone / e-mail / réseaux.
