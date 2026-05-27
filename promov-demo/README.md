# Promov — Démo MVP

Application de gestion de programmes immobiliers. React + Vite + Tailwind, avec une couche de données qui fonctionne **en mode démo** (sans backend) ou **branchée sur Supabase**.

## Démarrer en 2 minutes (mode démo)

```bash
npm install
npm run dev
```

Ouvre `http://localhost:5173`. L'app tourne avec des données fictives — parfait pour une démo client immédiate. Aucune base de données requise.

## Ce que contient la démo

- **Tableau de bord** — KPIs consolidés, programmes en cours, alertes récentes
- **Programmes** — liste filtrable par statut + création de programme
- **Détail programme** — 4 onglets : Lots, Intervenants, Timeline, Bilan financier
- **Bilan financier** — recettes/charges éditables au clic, marge recalculée en direct
- **Alertes** — vue filtrée par niveau (urgent / attention / info)
- **Intervenants** — annuaire transversal tous programmes
- **Bilans** — vue consolidée avec graphique recettes vs charges

### À montrer en démo

1. Ouvre un programme → onglet **Lots** → clique sur une pastille de statut.
   Elle passe Libre → Réservé → Vendu, et **les KPIs du programme se recalculent instantanément**.
2. Onglet **Bilan financier** → clique sur un montant → modifie-le.
   La marge et le taux de marge se mettent à jour en direct.
3. Ajoute une ligne de charge → l'impact est immédiat.

C'est l'argument anti-Excel : tout est lié, rien à ressaisir.

## Passer en mode Supabase (vrai backend)

### 1. Crée un projet Supabase

Sur [supabase.com](https://supabase.com), crée un projet (gratuit).

### 2. Crée les tables

Dans Supabase → **SQL Editor** → colle le contenu de `supabase_schema.sql` → exécute.
Cela crée les 6 tables, la sécurité (RLS) et active le temps réel.

### 3. Configure les variables d'environnement

```bash
cp .env.example .env
```

Édite `.env` avec tes clés (Supabase → Project Settings → API) :

```
VITE_SUPABASE_URL=https://ton-projet.supabase.co
VITE_SUPABASE_ANON_KEY=ta-cle-anon
VITE_DEMO_MODE=false
```

### 4. (Optionnel) Charge des données de démo

Crée d'abord un compte via l'app, récupère ton User ID dans
Supabase → Authentication → Users, puis dans le SQL Editor exécute
`supabase_seed.sql` en remplaçant `TON_USER_ID` par ta vraie valeur.

### 5. Relance

```bash
npm run dev
```

L'app utilise maintenant Supabase. **Aucun changement de code** : tout passe
par `src/lib/db.js` qui bascule automatiquement selon `VITE_DEMO_MODE`.

## Architecture

```
src/
  lib/
    supabase.js   — client Supabase + bascule DEMO_MODE
    db.js         — couche d'accès unifiée (démo OU Supabase)
    utils.js      — formatage, constantes de statuts
  data/
    demoData.js   — données fictives du mode démo
  hooks/
    useProgrammes.js      — liste + un programme
    useProgrammeDetail.js — lots, intervenants, étapes + stats
    useBilan.js           — bilan financier + totaux + temps réel
  components/     — Sidebar, Layout, cartes, onglets, BilanFinancier
  pages/          — Dashboard, Programmes, ProgrammeDetail, Alertes,
                    Intervenants, Bilans
```

Le point clé : **les composants ne savent pas** s'ils parlent à des données
fictives ou à Supabase. Ils appellent `db.getProgrammes()`, `db.updateLot()`,
etc. La bascule est centralisée dans une seule variable.

## Déployer sur Vercel

```bash
npm run build
```

Pousse le repo sur GitHub, importe-le dans Vercel. Ajoute les 3 variables
d'environnement dans Vercel → Settings → Environment Variables.
Build command : `npm run build` · Output : `dist`.

## Prochaines étapes (hors périmètre de cette démo)

- Authentification réelle (Supabase Auth — `signUp` / `signInWithPassword`)
- Abonnements Stripe (plans Starter / Pro)
- Export PDF des bilans (jsPDF ou react-pdf)
- Notifications email (Resend) sur les alertes urgentes
