-- =====================================================================
-- PROMOV — Schéma de base de données Supabase
-- =====================================================================
-- À exécuter dans : Supabase > SQL Editor > New query
-- Crée toutes les tables, la sécurité (RLS) et des données de démonstration.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. TABLE : programmes
-- ---------------------------------------------------------------------
create table if not exists programmes (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid references auth.users on delete cascade,
  nom           text not null,
  localisation  text,
  pays          text,                 -- 'maroc' | 'espagne' | 'portugal'
  statut        text default 'etude', -- 'etude' | 'construction' | 'commercialisation' | 'livraison'
  icon          text default '🏢',
  budget_total  numeric default 0,
  devise        text default 'DH',
  livraison     text,
  created_at    timestamptz default now()
);

-- ---------------------------------------------------------------------
-- 2. TABLE : lots
-- ---------------------------------------------------------------------
create table if not exists lots (
  id            uuid primary key default gen_random_uuid(),
  programme_id  uuid references programmes(id) on delete cascade,
  reference     text not null,        -- ex: 'A-01'
  type_lot      text,                 -- ex: 'T3'
  surface       numeric,
  prix          numeric default 0,
  statut        text default 'libre', -- 'libre' | 'reserve' | 'vendu'
  acquereur     text,
  created_at    timestamptz default now()
);

-- ---------------------------------------------------------------------
-- 3. TABLE : intervenants
-- ---------------------------------------------------------------------
create table if not exists intervenants (
  id            uuid primary key default gen_random_uuid(),
  programme_id  uuid references programmes(id) on delete cascade,
  nom           text not null,
  role          text,                 -- 'Architecte', 'Entreprise générale', etc.
  telephone     text,
  email         text,
  created_at    timestamptz default now()
);

-- ---------------------------------------------------------------------
-- 4. TABLE : bilan_lignes (recettes et charges)
-- ---------------------------------------------------------------------
create table if not exists bilan_lignes (
  id            uuid primary key default gen_random_uuid(),
  programme_id  uuid references programmes(id) on delete cascade,
  categorie     text not null,        -- 'recette' | 'charge'
  libelle       text not null,
  montant       numeric default 0,
  date_prevue   date,
  date_reelle   date,
  statut        text default 'prevu', -- 'prevu' | 'encaisse' | 'paye'
  created_at    timestamptz default now()
);

-- ---------------------------------------------------------------------
-- 5. TABLE : alertes
-- ---------------------------------------------------------------------
create table if not exists alertes (
  id            uuid primary key default gen_random_uuid(),
  programme_id  uuid references programmes(id) on delete cascade,
  niveau        text default 'info',  -- 'urgent' | 'attention' | 'info'
  titre         text not null,
  description   text,
  lue           boolean default false,
  created_at    timestamptz default now()
);

-- ---------------------------------------------------------------------
-- 6. TABLE : etapes_timeline
-- ---------------------------------------------------------------------
create table if not exists etapes_timeline (
  id            uuid primary key default gen_random_uuid(),
  programme_id  uuid references programmes(id) on delete cascade,
  libelle       text not null,
  date_etape    text,
  terminee      boolean default false,
  ordre         int default 0
);

-- =====================================================================
-- SÉCURITÉ — Row Level Security (RLS)
-- Chaque utilisateur ne voit QUE ses propres données.
-- =====================================================================

alter table programmes      enable row level security;
alter table lots            enable row level security;
alter table intervenants    enable row level security;
alter table bilan_lignes    enable row level security;
alter table alertes         enable row level security;
alter table etapes_timeline enable row level security;

-- Programmes : l'utilisateur voit/modifie ses propres programmes
create policy "programmes_owner" on programmes
  for all using (user_id = auth.uid());

-- Tables liées : accès si le programme parent appartient à l'utilisateur
create policy "lots_owner" on lots
  for all using (programme_id in (select id from programmes where user_id = auth.uid()));

create policy "intervenants_owner" on intervenants
  for all using (programme_id in (select id from programmes where user_id = auth.uid()));

create policy "bilan_owner" on bilan_lignes
  for all using (programme_id in (select id from programmes where user_id = auth.uid()));

create policy "alertes_owner" on alertes
  for all using (programme_id in (select id from programmes where user_id = auth.uid()));

create policy "etapes_owner" on etapes_timeline
  for all using (programme_id in (select id from programmes where user_id = auth.uid()));

-- =====================================================================
-- TEMPS RÉEL — Activer les souscriptions live
-- =====================================================================
alter publication supabase_realtime add table bilan_lignes;
alter publication supabase_realtime add table lots;
alter publication supabase_realtime add table alertes;

-- =====================================================================
-- FIN DU SCHÉMA
-- Pour insérer des données de démo après avoir créé un compte,
-- voir le fichier seed.sql
-- =====================================================================
