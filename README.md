# StockPro 📦

Application de gestion de stock intelligente pour PME au Maroc.

**Stack** : Next.js 14 · TypeScript · Tailwind CSS · Prisma · PostgreSQL · NextAuth

---

## 🚀 Développement local

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer la BDD (SQLite local par défaut)
npx prisma migrate dev
npm run db:seed

# 3. Démarrer le serveur de dev
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

### Comptes de démonstration

| Rôle | Email | Mot de passe |
|---|---|---|
| 👑 Admin | `yassiraddadi@gmail.com` | `admin123` |
| 📊 Manager | `manager@stockpro.ma` | `admin123` |
| 💰 Caissier | `caisse@stockpro.ma` | `caisse123` |

---

## 🌍 Déploiement production (Supabase + Vercel)

Voir [DEPLOYMENT.md](./DEPLOYMENT.md) pour le guide complet.

**Variables d'environnement requises** :
- `DATABASE_URL` (Supabase pooled)
- `DIRECT_URL` (Supabase direct, pour les migrations)
- `NEXTAUTH_URL` (URL de production)
- `NEXTAUTH_SECRET` (générer avec `openssl rand -base64 32`)
- `RESEND_API_KEY` (optionnel, pour reset password)

---

## 📁 Structure

```
app/
├── (auth)/           Pages publiques (login, register, forgot-password)
├── (app)/            Pages protégées (avec sidebar)
│   ├── produits/
│   ├── inventaire/
│   ├── ventes/
│   └── ...
└── api/auth/         Routes NextAuth + register + reset

components/
├── layout/           Sidebar, Topbar, MainLayout
└── ui/               Composants partagés

lib/
├── prisma.ts         Client Prisma singleton
├── auth.ts           Config NextAuth
├── permissions.ts    Système de permissions par rôle
└── activity.ts       Logging des actions

prisma/
├── schema.prisma     Modèles BDD
└── seed.ts           Données de démonstration
```

---

## 🔐 Permissions par rôle

| Module | Admin | Manager | Caissier | Magasinier |
|---|:-:|:-:|:-:|:-:|
| Dashboard | ✅ | ✅ | ✅ | ✅ |
| Produits | ✅ | ✅ | — | ✅ |
| Inventaire | ✅ | ✅ | — | ✅ |
| Ventes (POS) | ✅ | ✅ | ✅ | — |
| Achats | ✅ | ✅ | — | — |
| Clients | ✅ | ✅ | ✅ | — |
| Fournisseurs | ✅ | ✅ | — | — |
| Comptabilité | ✅ | ✅ | — | — |
| Analytics | ✅ | ✅ | — | — |
| Magasins | ✅ | — | — | — |
| Utilisateurs | ✅ | — | — | — |
| Activité | ✅ | — | — | — |

---

## 🛠️ Commandes utiles

```bash
npm run dev               # Serveur de dev
npm run build             # Build production
npm run db:studio         # Interface visuelle Prisma
npm run db:seed           # Re-seed la BDD
npx prisma migrate dev    # Nouvelle migration
```
