# Market237

MVP d'une plateforme de petites annonces (véhicules, immobilier, téléphonie...) pour le Cameroun.

## Stack

- **Frontend** : React + Vite + Tailwind CSS
- **Backend / DB / Auth / Storage** : [Supabase](https://supabase.com) (aucun serveur à héberger)
- **Déploiement** : Vercel / Netlify (plan gratuit)

## Fonctionnalités du MVP

- Inscription / connexion par email
- Publier une annonce (titre, description, prix, catégorie, ville, photo)
- Parcourir / rechercher / filtrer les annonces
- Contacter le vendeur (téléphone / WhatsApp)
- Gérer ses propres annonces (voir / supprimer)

Volontairement hors scope pour l'instant : KYC, paiement Premium (Orange Money / MTN MoMo), messagerie interne, modération admin.

## Mise en route

### 1. Créer un projet Supabase

1. Va sur [supabase.com](https://supabase.com) et crée un projet gratuit.
2. Dans **SQL Editor**, exécute le contenu de [`supabase/schema.sql`](./supabase/schema.sql). Cela crée la table `ads`, les règles de sécurité (RLS) et le bucket de stockage pour les photos.
3. Dans **Project Settings > API**, récupère `Project URL` et la clé `anon public`.

### 2. Configurer les variables d'environnement

```bash
cp .env.example .env
```

Renseigne `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` dans `.env`.

### 3. Installer et lancer

```bash
npm install
npm run dev
```

### 4. Déployer gratuitement

Connecte le dépôt à [Vercel](https://vercel.com) ou [Netlify](https://netlify.com), renseigne les mêmes variables d'environnement dans les settings du projet, et déploie.

## Prochaines étapes (post-MVP)

- KYC manuel puis via un agrégateur (CamPay / NotchPay) une fois le concept validé
- Paiement Premium via CamPay / NotchPay (Orange Money & MTN MoMo)
- Messagerie interne (Supabase Realtime)
- Panneau de modération admin
