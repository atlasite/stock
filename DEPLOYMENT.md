# 🚀 Guide de migration vers PostgreSQL (production)

## Pourquoi migrer ?

SQLite est parfait pour le développement local mais a des limitations en production :
- ❌ Pas de connexions concurrentes massives
- ❌ Pas adapté aux déploiements multi-serveurs (Vercel, AWS, etc.)
- ❌ Sauvegardes manuelles
- ✅ PostgreSQL : scalable, robuste, standard de l'industrie

## Option 1 : Supabase (recommandé — gratuit jusqu'à 500MB)

### Étape 1 — Créer le projet
1. Aller sur https://supabase.com → "New project"
2. Choisir région : **Europe (Frankfurt)** pour un bon ping depuis le Maroc
3. Choisir un mot de passe BDD fort (à garder précieusement)

### Étape 2 — Récupérer les URLs
Dans **Settings → Database** :
- Onglet **"Connection string"** → **URI**
- Sélectionner **"Transaction"** (pour pgBouncer)
- Copier les 2 URLs (Pooled + Direct)

### Étape 3 — Configurer le projet
```bash
# .env
DATABASE_URL="postgresql://postgres.xxx:PASSWORD@aws-0-eu-central-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.xxx:PASSWORD@aws-0-eu-central-1.pooler.supabase.com:5432/postgres"
```

### Étape 4 — Modifier le schéma Prisma
```prisma
datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}
```

### Étape 5 — Migrer
```bash
# Supprimer les anciennes migrations SQLite
rm -rf prisma/migrations
rm prisma/dev.db

# Créer la nouvelle migration PostgreSQL
npx prisma migrate dev --name init

# Re-seed
npm run db:seed
```

## Option 2 : Neon (alternative)

1. https://neon.tech → New Project
2. Copier la **Pooled connection** dans `DATABASE_URL`
3. Suivre les étapes 4-5 ci-dessus

## Option 3 : PostgreSQL local (Docker)

```bash
docker run -d \
  --name stockpro-pg \
  -e POSTGRES_PASSWORD=secret \
  -e POSTGRES_DB=stockpro \
  -p 5432:5432 \
  postgres:16
```

```bash
# .env
DATABASE_URL="postgresql://postgres:secret@localhost:5432/stockpro"
```

## 🔐 Sécurité avant le déploiement

1. **Générer un nouveau `NEXTAUTH_SECRET`** :
   ```bash
   openssl rand -base64 32
   ```

2. **Configurer un service email** (Resend recommandé) :
   - Créer un compte sur https://resend.com
   - Récupérer la clé API
   - Ajouter dans `.env` : `RESEND_API_KEY="re_xxx"`
   - Modifier `app/api/auth/forgot-password/route.ts` pour envoyer le mail

3. **HTTPS obligatoire** : Vercel / Netlify / Railway le font automatiquement.

4. **Retirer les comptes demo du seed** ou changer leurs mots de passe.

5. **Retirer `devUrl`** de `app/api/auth/forgot-password/route.ts` (ligne marquée 🚧).

## 🌍 Déployer sur Vercel (gratuit)

```bash
npm i -g vercel
vercel login
vercel
```

Dans les paramètres du projet Vercel, ajouter les variables d'environnement :
- `DATABASE_URL`
- `DIRECT_URL` (si Supabase)
- `NEXTAUTH_URL` (= URL Vercel, ex: `https://stockpro.vercel.app`)
- `NEXTAUTH_SECRET`
- `RESEND_API_KEY` (optionnel)

Et exécuter la migration :
```bash
npx prisma migrate deploy
```
